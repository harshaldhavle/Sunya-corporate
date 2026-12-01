import crypto from 'node:crypto';

const OTP_TTL_MS = 10 * 60 * 1000; // 10 minutes
const RESEND_COOLDOWN_MS = 60 * 1000; // 60 seconds
const TOKEN_TTL_MS = 30 * 60 * 1000; // 30 minutes
const MAX_ATTEMPTS = 5;

const otpRecords = new Map();

function getTokenSecret() {
  return (
    process.env.OTP_SECRET ||
    process.env.AWS_SECRET_ACCESS_KEY ||
    'dev-only-change-otp-secret-in-env'
  );
}

export function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function hashOtp(email, otp, salt) {
  return crypto
    .createHash('sha256')
    .update(`${email}:${otp}:${salt}`)
    .digest('hex');
}

export function issueOtp(rawEmail) {
  const email = normalizeEmail(rawEmail);
  const now = Date.now();
  const existing = otpRecords.get(email);

  if (existing && now - existing.lastSentAt < RESEND_COOLDOWN_MS) {
    const waitSeconds = Math.ceil(
      (RESEND_COOLDOWN_MS - (now - existing.lastSentAt)) / 1000
    );
    return { ok: false, waitSeconds };
  }

  const otp = String(crypto.randomInt(100000, 1000000));
  const salt = crypto.randomBytes(16).toString('hex');

  otpRecords.set(email, {
    hash: hashOtp(email, otp, salt),
    salt,
    expiresAt: now + OTP_TTL_MS,
    lastSentAt: now,
    attempts: 0,
  });

  return { ok: true, otp, expiresInMinutes: 10 };
}

export function verifyOtp(rawEmail, rawOtp) {
  const email = normalizeEmail(rawEmail);
  const otp = String(rawOtp || '').trim();
  const record = otpRecords.get(email);

  if (!record) {
    return { ok: false, error: 'No active verification code found. Please request a new code.' };
  }

  if (Date.now() > record.expiresAt) {
    otpRecords.delete(email);
    return { ok: false, error: 'Verification code has expired. Please request a new code.' };
  }

  if (record.attempts >= MAX_ATTEMPTS) {
    otpRecords.delete(email);
    return { ok: false, error: 'Too many invalid attempts. Please request a new code.' };
  }

  record.attempts += 1;

  const expectedBuf = Buffer.from(record.hash, 'hex');
  const actualBuf = Buffer.from(hashOtp(email, otp, record.salt), 'hex');
  const isMatch =
    expectedBuf.length === actualBuf.length &&
    crypto.timingSafeEqual(expectedBuf, actualBuf);

  if (!isMatch) {
    return {
      ok: false,
      error: `Invalid verification code (${MAX_ATTEMPTS - record.attempts} attempts remaining).`,
    };
  }

  otpRecords.delete(email);
  return {
    ok: true,
    verificationToken: createVerificationToken(email),
  };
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
