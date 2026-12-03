async function requestJson(url, options) {
  const res = await fetch(url, options);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

function postJson(url, payload) {
  return requestJson(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export async function getEmailVerificationStatus(email) {
  const clean = String(email || '').trim().toLowerCase();
  if (!clean) return { verified: false };
  return requestJson(`/api/auth/verification-status?email=${encodeURIComponent(clean)}`, {
    method: 'GET',
  });
}

export function syncVerifiedGoogleAccount(email, idToken) {
  return postJson('/api/auth/sync-verified', { email, idToken });
}

export function sendEmailOtp(email) {
  return postJson('/api/auth/send-otp', { email });
}

export function verifyEmailOtp(email, otp) {
  return postJson('/api/auth/verify-otp', { email, otp });
}

export function submitCorporateEnquiry(payload) {
  return postJson('/api/enquiry/submit', payload);
}

export function sendWelcomeEmail(payload) {
  return postJson('/api/auth/welcome-email', payload);
}
