import { useState, useEffect, useCallback } from 'react';
import {
  getEmailVerificationStatus,
  sendEmailOtp,
  verifyEmailOtp,
} from '../lib/emailApi';
import { saveStoredVerifiedEmail } from '../lib/verifiedStorage';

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

  const markVerified = useCallback((resolvedEmail, token = '') => {
    const clean = String(resolvedEmail || '').trim().toLowerCase();
    if (!clean) return;
    setEmail((prev) => (prev.trim().toLowerCase() === clean ? prev : clean));
    setVerifiedEmail(clean);
    setVerificationToken(token || 'verified');
    setOtpSent(false);
    setOtp('');
    setCooldown(0);
    saveStoredVerifiedEmail({ email: clean, verificationToken: token });
  }, []);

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
        const msg = 'Please enter an email address first.';
        setErrorMsg(msg);
        return { ok: false, error: msg };
      }
      setSending(true);
      try {
        // Check if this email was already verified previously before sending any code
        try {
          const check = await getEmailVerificationStatus(targetEmail);
          if (check?.verified) {
            markVerified(targetEmail, check.verificationToken || '');
            setStatusMsg('Email already verified — no verification code required.');
            if (onVerified) {
              await onVerified({
                email: targetEmail,
                verificationToken: check.verificationToken || '',
                alreadyVerified: true,
              });
            }
            return {
              ok: true,
              alreadyVerified: true,
              email: targetEmail,
              verificationToken: check.verificationToken || '',
            };
          }
        } catch {
          // Proceed cleanly to send-otp check if status call is unavailable
        }

        const data = await sendEmailOtp(targetEmail);
        if (data?.alreadyVerified) {
          const resolvedEmail = data.email || targetEmail;
          markVerified(resolvedEmail, data.verificationToken || '');
          setStatusMsg('Email already verified — no verification code required.');
          if (onVerified) {
            await onVerified({
              email: resolvedEmail,
              verificationToken: data.verificationToken || '',
              alreadyVerified: true,
            });
          }
          return {
            ok: true,
            alreadyVerified: true,
            email: resolvedEmail,
            verificationToken: data.verificationToken || '',
          };
        }

        setOtpSent(true);
        setCooldown(60);
        setStatusMsg(data.message || `Verification code sent to ${targetEmail}.`);
        return { ok: true, message: data.message };
      } catch (err) {
        setErrorMsg(err.message);
        return { ok: false, error: err.message };
      } finally {
        setSending(false);
      }
    },
    [normalized, markVerified, onVerified]
  );

  const confirmOtp = useCallback(async () => {
    setErrorMsg('');
    setStatusMsg('');
    if (!/^\d{6}$/.test(otp.trim())) {
      setErrorMsg('Enter the 6-digit code sent to your email.');
      return null;
    }
    setVerifying(true);
    try {
      const data = await verifyEmailOtp(normalized, otp.trim());
      const resolvedEmail = data.email || normalized;
      markVerified(resolvedEmail, data.verificationToken);
      setStatusMsg('Email verified successfully.');
      if (onVerified) {
        await onVerified({
          email: resolvedEmail,
          verificationToken: data.verificationToken,
          alreadyVerified: false,
        });
      }
      return { ok: true, email: resolvedEmail, verificationToken: data.verificationToken };
    } catch (err) {
      setErrorMsg(err.message);
      return null;
    } finally {
      setVerifying(false);
    }
  }, [normalized, otp, markVerified, onVerified]);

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
    markVerified,
    resetOtpState,
  };
}
