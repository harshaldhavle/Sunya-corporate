const STORAGE_KEY = 'sunya_corporate_verified_email';

export function readStoredVerifiedEmail(expectedEmail = '') {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const email = String(parsed?.email || '').trim().toLowerCase();
    if (!email) return null;

    const normalizedExpected = String(expectedEmail || '').trim().toLowerCase();
    if (normalizedExpected && email !== normalizedExpected) {
      return null;
    }

    return {
      email,
      verificationToken: String(parsed?.verificationToken || ''),
      displayName: String(parsed?.displayName || ''),
      verifiedAt: parsed?.verifiedAt || '',
    };
  } catch {
    return null;
  }
}

export function saveStoredVerifiedEmail({ email, verificationToken = '', displayName = '' }) {
  const normalized = String(email || '').trim().toLowerCase();
  if (!normalized) return null;

  const record = {
    email: normalized,
    verificationToken: String(verificationToken || ''),
    displayName: String(displayName || '').trim(),
    verifiedAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage errors in private browsing / restricted environments
  }

  return record;
}

export function clearStoredVerifiedEmail() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
