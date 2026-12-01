async function postJson(url, payload) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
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
