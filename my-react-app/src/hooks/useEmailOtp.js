import { useState, useEffect, useCallback } from 'react';
import { sendEmailOtp, verifyEmailOtp } from '../lib/emailApi';

export function useEmailOtp(initialEmail = '', onVerified) {
  const [email, setEmail] = useState(initialEmail);
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [verifiedEmail, setVerifiedEmail] = useState('');
  const [verificationToken, setVerificationToken] = useState('');
  const [cooldown, setCooldown] = useState(0);
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const normalized = email.trim().toLowerCase();
  const isVerified = Boolean(verificationToken && verifiedEmail === normalized);

  const updateEmail = useCallback((nextEmail) => {
    setEmail(nextEmail);
    setErrorMsg('');
    setStatusMsg('');
    if (nextEmail.trim().toLowerCase() !== verifiedEmail) {
      setOtpSent(false);
      setOtp('');
      setVerificationToken('');
    }
  }, [verifiedEmail]);

  const requestOtp = useCallback(
    async (overrideEmail) => {
      const targetEmail =
        typeof overrideEmail === 'string' && overrideEmail.trim()
          ? overrideEmail.trim().toLowerCase()
          : normalized;

      if (typeof overrideEmail === 'string' && overrideEmail.trim()) {
        setEmail(overrideEmail.trim());
      }

      setErrorMsg('');
      setStatusMsg('');
      if (!targetEmail) {
        setErrorMsg('Please enter an email address first.');
        return;
      }
      setSending(true);
      try {
        const data = await sendEmailOtp(targetEmail);
        setOtpSent(true);
        setCooldown(60);
        setStatusMsg(data.message || `Verification code sent to ${targetEmail}.`);
      } catch (err) {
        setErrorMsg(err.message);
      } finally {
        setSending(false);
      }
    },
    [normalized]
  );

  const confirmOtp = useCallback(async () => {
    setErrorMsg('');
    setStatusMsg('');
    if (!/^\d{6}$/.test(otp.trim())) {
      setErrorMsg('Enter the 6-digit code sent to your email.');
      return;
    }
    setVerifying(true);
    try {
      const data = await verifyEmailOtp(normalized, otp.trim());
      const resolvedEmail = data.email || normalized;
      setVerifiedEmail(resolvedEmail);
      setVerificationToken(data.verificationToken);
      setStatusMsg('Email verified successfully.');
      if (onVerified) {
        await onVerified({
          email: resolvedEmail,
          verificationToken: data.verificationToken,
        });
      }
      return { ok: true, email: resolvedEmail, verificationToken: data.verificationToken };
    } catch (err) {
      setErrorMsg(err.message);
      return null;
    } finally {
      setVerifying(false);
    }
  }, [normalized, otp, onVerified]);

  const resetOtpState = useCallback(() => {
    setOtp('');
    setOtpSent(false);
    setVerifiedEmail('');
    setVerificationToken('');
    setCooldown(0);
    setStatusMsg('');
    setErrorMsg('');
  }, []);

  return {
    email,
    setEmail: updateEmail,
    otp,
    setOtp,
    otpSent,
    isVerified,
    verificationToken,
    cooldown,
    sending,
    verifying,
    statusMsg,
    errorMsg,
    requestOtp,
    confirmOtp,
    resetOtpState,
  };
}
