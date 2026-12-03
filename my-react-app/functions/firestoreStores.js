import crypto from 'node:crypto';
import { initializeApp, getApps } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';

const app = getApps().length ? getApps()[0] : initializeApp();
const db = getFirestore(app);
const adminAuth = getAuth(app);

const OTP_COLLECTION = 'corporate_reset_otps';
const VERIFIED_COLLECTION = 'corporate_reset_verified_emails';
const OTP_TTL_MS = 10 * 60 * 1000;
const RESEND_COOLDOWN_MS = 60 * 1000;
const TOKEN_TTL_MS = 30 * 60 * 1000;
const MAX_ATTEMPTS = 5;

export function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function emailKey(rawEmail) {
  return crypto.createHash('sha256').update(normalizeEmail(rawEmail)).digest('hex');
}

function getTokenSecret() {
  return (
    process.env.OTP_SECRET ||
    process.env.AWS_SECRET_ACCESS_KEY ||
    'dev-only-change-otp-secret-in-env'
  );
}

function hashOtp(email, otp, salt) {
  return crypto
    .createHash('sha256')
    .update(`${email}:${otp}:${salt}`)
    .digest('hex');
}

export function createVerificationToken(rawEmail) {
  const email = normalizeEmail(rawEmail);
  const exp = Date.now() + TOKEN_TTL_MS;
  const payload = Buffer.from(JSON.stringify({ email, exp })).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getTokenSecret())
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

export function validateVerificationToken(rawEmail, token) {
  const email = normalizeEmail(rawEmail);
  if (!token || typeof token !== 'string' || !token.includes('.')) {
    return false;
  }

  const [payload, sig] = token.split('.');
  const expectedSig = crypto
    .createHmac('sha256', getTokenSecret())
    .update(payload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (
    sigBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return false;
  }

  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return data.email === email && typeof data.exp === 'number' && Date.now() <= data.exp;
  } catch {
    return false;
  }
}

export async function verifyFirebaseUserToken(idToken, expectedEmail) {
  try {
    const decoded = await adminAuth.verifyIdToken(idToken);
    return normalizeEmail(decoded?.email) === normalizeEmail(expectedEmail);
  } catch {
    return false;
  }
}

export async function issueOtp(rawEmail) {
  const email = normalizeEmail(rawEmail);
  const now = Date.now();
  const docRef = db.collection(OTP_COLLECTION).doc(emailKey(email));
  const snap = await docRef.get();

  if (snap.exists) {
    const existing = snap.data();
    if (existing?.lastSentAt && now - existing.lastSentAt < RESEND_COOLDOWN_MS) {
      const waitSeconds = Math.ceil(
        (RESEND_COOLDOWN_MS - (now - existing.lastSentAt)) / 1000
      );
      return { ok: false, waitSeconds };
    }
  }

  const otp = String(crypto.randomInt(100000, 1000000));
  const salt = crypto.randomBytes(16).toString('hex');

  await docRef.set({
    email,
    hash: hashOtp(email, otp, salt),
    salt,
    expiresAt: now + OTP_TTL_MS,
    lastSentAt: now,
    attempts: 0,
  });

  return { ok: true, otp, expiresInMinutes: 10 };
}

export async function verifyOtp(rawEmail, rawOtp) {
  const email = normalizeEmail(rawEmail);
  const otp = String(rawOtp || '').trim();
  const docRef = db.collection(OTP_COLLECTION).doc(emailKey(email));
  const snap = await docRef.get();

  if (!snap.exists) {
    return { ok: false, error: 'No active verification code found. Please request a new code.' };
  }

  const record = snap.data();
  if (Date.now() > record.expiresAt) {
    await docRef.delete();
    return { ok: false, error: 'Verification code has expired. Please request a new code.' };
  }

  if ((record.attempts || 0) >= MAX_ATTEMPTS) {
    await docRef.delete();
    return { ok: false, error: 'Too many invalid attempts. Please request a new code.' };
  }

  const nextAttempts = (record.attempts || 0) + 1;
  const expectedBuf = Buffer.from(record.hash, 'hex');
  const actualBuf = Buffer.from(hashOtp(email, otp, record.salt), 'hex');
  const isMatch =
    expectedBuf.length === actualBuf.length &&
    crypto.timingSafeEqual(expectedBuf, actualBuf);

  if (!isMatch) {
    await docRef.update({ attempts: nextAttempts });
    return {
      ok: false,
      error: `Invalid verification code (${MAX_ATTEMPTS - nextAttempts} attempts remaining).`,
    };
  }

  await docRef.delete();
  return {
    ok: true,
    verificationToken: createVerificationToken(email),
  };
}

export async function isEmailVerified(rawEmail) {
  const email = normalizeEmail(rawEmail);
  if (!email) return false;
  const snap = await db.collection(VERIFIED_COLLECTION).doc(emailKey(email)).get();
  return Boolean(snap.exists && snap.data()?.verified);
}

export async function markEmailVerified(rawEmail, { method = 'otp', welcomeEmailSent } = {}) {
  const email = normalizeEmail(rawEmail);
  if (!email) return null;

  const docRef = db.collection(VERIFIED_COLLECTION).doc(emailKey(email));
  const snap = await docRef.get();
  const existing = snap.exists ? snap.data() : {};

  const next = {
    email,
    verified: true,
    method: existing.method || method,
    welcomeEmailSent:
      typeof welcomeEmailSent === 'boolean'
        ? Boolean(existing.welcomeEmailSent || welcomeEmailSent)
        : Boolean(existing.welcomeEmailSent),
    verifiedAt: existing.verifiedAt || FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  };

  await docRef.set(next, { merge: true });
  return next;
}

export async function hasWelcomeEmailBeenSent(rawEmail) {
  const email = normalizeEmail(rawEmail);
  if (!email) return false;
  const snap = await db.collection(VERIFIED_COLLECTION).doc(emailKey(email)).get();
  return Boolean(snap.exists && snap.data()?.welcomeEmailSent);
}

export async function markWelcomeEmailSent(rawEmail) {
  const email = normalizeEmail(rawEmail);
  if (!email) return;

  await db.collection(VERIFIED_COLLECTION).doc(emailKey(email)).set(
    {
      email,
      verified: true,
      welcomeEmailSent: true,
      welcomeSentAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    },
    { merge: true }
  );
}
