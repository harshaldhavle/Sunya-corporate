import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import { getSesStatus, sendSesEmail } from './sesClient.js';
import {
  normalizeEmail,
  issueOtp,
  verifyOtp,
  createVerificationToken,
  validateVerificationToken,
} from './otpStore.js';
import {
  isEmailVerified,
  markEmailVerified,
  hasWelcomeEmailBeenSent,
  markWelcomeEmailSent,
} from './verifiedStore.js';
import {
  buildWelcomeEmail,
  buildOtpEmail,
  buildEnquiryUserEmail,
  buildEnquiryAdminEmail,
} from './emailTemplates.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const app = express();
const PORT = Number(process.env.PORT || 4000);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function decodeJwtPayload(token) {
  const parts = String(token || '').split('.');
  if (parts.length !== 3) return null;
  try {
    return JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
  } catch {
    return null;
  }
}

async function verifyFirebaseIdToken(idToken, expectedEmail) {
  const payload = decodeJwtPayload(idToken);
  if (!payload) return false;
  if (normalizeEmail(payload.email) !== expectedEmail) return false;
  if (typeof payload.exp === 'number' && payload.exp * 1000 <= Date.now()) return false;

  const projectId = process.env.VITE_FIREBASE_PROJECT_ID;
  if (projectId && payload.aud && payload.aud !== projectId) return false;

  const useEmulator = process.env.VITE_USE_FIREBASE_EMULATOR === 'true';
  const apiKey = process.env.VITE_FIREBASE_API_KEY;
  if (!useEmulator && apiKey) {
    const resp = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      }
    );
    if (!resp.ok) return false;
    const data = await resp.json().catch(() => null);
    const matched = data?.users?.some(
      (u) => normalizeEmail(u.email) === expectedEmail
    );
    return Boolean(matched);
  }

  return true;
}

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || true,
  })
);
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (_req, res) => {
  const ses = getSesStatus();
  res.json({
    ok: true,
    sesConfigured: ses.configured,
    fromEmail: ses.fromEmail,
  });
});

app.get('/api/auth/verification-status', (req, res) => {
  const email = normalizeEmail(req.query?.email);
  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  if (isEmailVerified(email)) {
    return res.json({
      ok: true,
      email,
      verified: true,
      verificationToken: createVerificationToken(email),
    });
  }

  return res.json({
    ok: true,
    email,
    verified: false,
  });
});

app.post('/api/auth/sync-verified', async (req, res) => {
  const email = normalizeEmail(req.body?.email);
  const idToken = String(req.body?.idToken || '');
  if (!EMAIL_REGEX.test(email) || !idToken) {
    return res.status(400).json({ error: 'Email and ID token are required.' });
  }

  const isGoogleVerified = await verifyFirebaseIdToken(idToken, email);
  if (!isGoogleVerified) {
    return res.status(403).json({ error: 'Authentication verification failed.' });
  }

  markEmailVerified(email, { method: 'google', welcomeEmailSent: true });
  return res.json({
    ok: true,
    verified: true,
    email,
    verificationToken: createVerificationToken(email),
  });
});

app.post('/api/auth/send-otp', async (req, res) => {
  const email = normalizeEmail(req.body?.email);
  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  if (isEmailVerified(email)) {
    return res.json({
      ok: true,
      alreadyVerified: true,
      email,
      verificationToken: createVerificationToken(email),
      message: `${email} is already verified. No new verification code is needed.`,
    });
  }

  if (!getSesStatus().configured) {
    return res.status(503).json({
      error:
        'AWS SES is not configured on the server yet. Add AWS_REGION, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, and SES_FROM_EMAIL to .env.',
    });
  }

  const issued = issueOtp(email);
  if (!issued.ok) {
    return res.status(429).json({
      error: `Please wait ${issued.waitSeconds}s before requesting another code.`,
      waitSeconds: issued.waitSeconds,
    });
  }

  try {
    const emailContent = buildOtpEmail({
      otp: issued.otp,
      expiresInMinutes: issued.expiresInMinutes,
      email,
    });
    await sendSesEmail({
      to: email,
      ...emailContent,
    });
    return res.json({
      ok: true,
      message: `Verification code sent to ${email}.`,
    });
  } catch (err) {
    console.error('AWS SES send-otp error:', err);
    return res.status(502).json({
      error: err?.message || 'Failed to send verification email via AWS SES.',
    });
  }
});

app.post('/api/auth/verify-otp', (req, res) => {
  const email = normalizeEmail(req.body?.email);
  const otp = String(req.body?.otp || '').trim();

  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (!/^\d{6}$/.test(otp)) {
    return res.status(400).json({ error: 'Please enter the 6-digit verification code.' });
  }

  const result = verifyOtp(email, otp);
  if (!result.ok) {
    return res.status(400).json({ error: result.error });
  }

  markEmailVerified(email, { method: 'otp' });

  return res.json({
    ok: true,
    verified: true,
    email,
    verificationToken: result.verificationToken,
  });
});

app.post('/api/auth/welcome-email', async (req, res) => {
  const email = normalizeEmail(req.body?.email);
  const name = String(req.body?.name || '').trim();
  const verificationToken = String(req.body?.verificationToken || '');
  const idToken = String(req.body?.idToken || '');

  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  const isOtpVerified = validateVerificationToken(email, verificationToken);
  const isGoogleVerified = idToken ? await verifyFirebaseIdToken(idToken, email) : false;
  const previouslyVerified = isEmailVerified(email);

  if (!isOtpVerified && !isGoogleVerified && !previouslyVerified) {
    return res.status(403).json({ error: 'Authentication verification failed.' });
  }

  markEmailVerified(email, { method: isGoogleVerified ? 'google' : 'otp' });

  if (hasWelcomeEmailBeenSent(email)) {
    return res.json({ ok: true, alreadySent: true });
  }

  if (!getSesStatus().configured) {
    return res.status(503).json({ error: 'AWS SES is not configured on the server.' });
  }

  try {
    const mail = buildWelcomeEmail({ name, email });
    await sendSesEmail({ to: email, ...mail });
    markWelcomeEmailSent(email);
    return res.json({ ok: true, sent: true });
  } catch (err) {
    console.error('AWS SES welcome-email error:', err);
    return res.status(502).json({
      error: err?.message || 'Failed to send welcome email via AWS SES.',
    });
  }
});

app.post('/api/enquiry/submit', async (req, res) => {
  const company = String(req.body?.company || '').trim();
  const name = String(req.body?.name || '').trim();
  const email = normalizeEmail(req.body?.email);
  const teamSize = String(req.body?.teamSize || '').trim();
  const program = String(req.body?.program || '').trim();
  const message = String(req.body?.message || '').trim();
  const verificationToken = String(req.body?.verificationToken || '');
  const idToken = String(req.body?.idToken || '');

  if (!company || !name || !EMAIL_REGEX.test(email) || !teamSize || !program) {
    return res.status(400).json({ error: 'Please complete all required fields.' });
  }

  const isOtpVerified = validateVerificationToken(email, verificationToken);
  const isGoogleVerified = idToken ? await verifyFirebaseIdToken(idToken, email) : false;
  const previouslyVerified = isEmailVerified(email);

  if (!isOtpVerified && !isGoogleVerified && !previouslyVerified) {
    return res.status(403).json({
      error: 'Please verify your work email with the 6-digit OTP code before submitting.',
    });
  }

  markEmailVerified(email, { method: isGoogleVerified ? 'google' : 'otp' });

  if (!getSesStatus().configured) {
    return res.status(503).json({
      error: 'AWS SES is not configured on the server.',
    });
  }

  const adminEmail = process.env.SES_ADMIN_EMAIL || 'sunyameditationstudio@gmail.com';
  const referenceId = `SCR-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;

  try {
    const userMail = buildEnquiryUserEmail({
      company,
      name,
      program,
      teamSize,
      referenceId,
    });
    const adminMail = buildEnquiryAdminEmail({
      company,
      name,
      email,
      teamSize,
      program,
      message,
      referenceId,
    });

    await Promise.all([
      sendSesEmail({ to: email, ...userMail }),
      sendSesEmail({ to: adminEmail, replyTo: email, ...adminMail }),
    ]);

    return res.json({
      ok: true,
      referenceId,
      message: 'Enquiry submitted and under-review email sent via AWS SES.',
    });
  } catch (err) {
    console.error('AWS SES enquiry error:', err);
    return res.status(502).json({
      error: err?.message || 'Failed to send confirmation email via AWS SES.',
    });
  }
});

// Serve built Vite SPA in production
if (process.env.NODE_ENV === 'production') {
  const distDir = path.resolve(__dirname, '../dist');
  app.use(express.static(distDir));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Sunya Corporate API server listening on http://localhost:${PORT}`);
});
