import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalizeEmail } from './otpStore.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, 'data');
const STORE_PATH = path.join(DATA_DIR, 'verified-emails.json');

const verifiedMap = new Map();

function loadStore() {
  try {
    if (!fs.existsSync(STORE_PATH)) return;
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return;
    for (const [key, entry] of Object.entries(parsed)) {
      const email = normalizeEmail(key);
      if (email && entry && entry.verified) {
        verifiedMap.set(email, {
          email,
          verified: true,
          method: entry.method || 'otp',
          verifiedAt: entry.verifiedAt || new Date().toISOString(),
          welcomeEmailSent: Boolean(entry.welcomeEmailSent),
          welcomeSentAt: entry.welcomeSentAt || null,
        });
      }
    }
  } catch (err) {
    console.warn('Unable to read verified email store:', err?.message || err);
  }
}

function persistStore() {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const obj = Object.fromEntries(verifiedMap.entries());
    const tmpPath = `${STORE_PATH}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(obj, null, 2), 'utf8');
    fs.renameSync(tmpPath, STORE_PATH);
  } catch (err) {
    console.warn('Unable to persist verified email store:', err?.message || err);
  }
}

loadStore();

export function isEmailVerified(rawEmail) {
  const email = normalizeEmail(rawEmail);
  return Boolean(email && verifiedMap.get(email)?.verified);
}

export function getVerifiedRecord(rawEmail) {
  const email = normalizeEmail(rawEmail);
  return email ? verifiedMap.get(email) || null : null;
}

export function markEmailVerified(rawEmail, { method = 'otp', welcomeEmailSent } = {}) {
  const email = normalizeEmail(rawEmail);
  if (!email) return null;

  const existing = verifiedMap.get(email);
  const next = {
    email,
    verified: true,
    method: existing?.method || method,
    verifiedAt: existing?.verifiedAt || new Date().toISOString(),
    welcomeEmailSent:
      typeof welcomeEmailSent === 'boolean'
        ? existing?.welcomeEmailSent || welcomeEmailSent
        : Boolean(existing?.welcomeEmailSent),
    welcomeSentAt: existing?.welcomeSentAt || null,
  };

  verifiedMap.set(email, next);
  persistStore();
  return next;
}

export function hasWelcomeEmailBeenSent(rawEmail) {
  const email = normalizeEmail(rawEmail);
  return Boolean(email && verifiedMap.get(email)?.welcomeEmailSent);
}

export function markWelcomeEmailSent(rawEmail) {
  const email = normalizeEmail(rawEmail);
  if (!email) return;

  const existing = verifiedMap.get(email) || {
    email,
    verified: true,
    method: 'otp',
    verifiedAt: new Date().toISOString(),
  };

  verifiedMap.set(email, {
    ...existing,
    verified: true,
    welcomeEmailSent: true,
    welcomeSentAt: existing.welcomeSentAt || new Date().toISOString(),
  });
  persistStore();
}
