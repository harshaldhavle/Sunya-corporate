import { useState, useEffect, useRef } from 'react';
import {
  Mail,
  Phone,
  Sparkles,
  ArrowUpRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import InstagramIcon from './InstagramIcon';
import { useEmailOtp } from '../hooks/useEmailOtp';
import {
  getEmailVerificationStatus,
  submitCorporateEnquiry,
  syncVerifiedGoogleAccount,
} from '../lib/emailApi';
import {
  readStoredVerifiedEmail,
  saveStoredVerifiedEmail,
} from '../lib/verifiedStorage';
import {
  isFirebaseConfigured,
  subscribeToAuth,
  getCorporateUserVerification,
  markCorporateUserVerified,
  saveCorporateEnquiry,
  ENQUIRIES_COLLECTION,
} from '../lib/firebase';
import { SITE_META } from '../data/corporateData';

const INITIAL_FORM = {
  company: '',
  name: '',
  teamSize: '25–100 employees',
  program: 'Free Daily Video + Monthly Corporate Reset',
  message: '',
};

const INPUT_CLASS =
  'w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#15803d] focus:ring-2 focus:ring-[#15803d]/10 focus:outline-none transition';

export default function ContactSection({ standalone = false }) {
  const [storedVerified, setStoredVerified] = useState(() => readStoredVerifiedEmail());
  const [form, setForm] = useState(() => ({
    ...INITIAL_FORM,
    name: readStoredVerifiedEmail()?.displayName || '',
  }));
  const [verifiedUser, setVerifiedUser] = useState(null);
  const [awaitingOtpStep, setAwaitingOtpStep] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [firestoreWarning, setFirestoreWarning] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState('');
  const otpState = useEmailOtp(storedVerified?.email || '');
  const otpActionsRef = useRef({
    setEmail: otpState.setEmail,
    markVerified: otpState.markVerified,
  });

  useEffect(() => {
    otpActionsRef.current = {
      setEmail: otpState.setEmail,
      markVerified: otpState.markVerified,
    };
  }, [otpState.setEmail, otpState.markVerified]);

  useEffect(() => {
    const unsubscribe = subscribeToAuth(async (currentUser) => {
      if (!currentUser) {
        setVerifiedUser(null);
        return;
      }

      const [fsStatus, apiStatus] = await Promise.all([
        getCorporateUserVerification(currentUser.uid),
        currentUser.email
          ? getEmailVerificationStatus(currentUser.email).catch(() => ({ verified: false }))
          : Promise.resolve({ verified: false }),
      ]);
      const localRecord = currentUser.email
        ? readStoredVerifiedEmail(currentUser.email)
        : null;

      if ((fsStatus.verified || apiStatus?.verified || localRecord) && currentUser.email) {
        setVerifiedUser(currentUser);
        let token = apiStatus?.verificationToken || localRecord?.verificationToken || '';
        if (!apiStatus?.verified) {
          try {
            const idToken = await currentUser.getIdToken();
            const synced = await syncVerifiedGoogleAccount(currentUser.email, idToken);
            if (synced?.verificationToken) {
              token = synced.verificationToken;
            }
          } catch {
            // Non-fatal
          }
        }
        if (!fsStatus.verified) {
          markCorporateUserVerified({
            uid: currentUser.uid,
            email: currentUser.email,
            displayName: currentUser.displayName || '',
            photoURL: currentUser.photoURL || '',
            welcomeEmailSent: true,
          }).catch(() => { });
        }
        const saved = saveStoredVerifiedEmail({
          email: currentUser.email,
          verificationToken: token,
          displayName: currentUser.displayName || '',
        });
        setStoredVerified(saved);
        otpActionsRef.current.setEmail(currentUser.email);
        otpActionsRef.current.markVerified(currentUser.email, token);
        if (currentUser.displayName) {
          setForm((prev) => (prev.name ? prev : { ...prev, name: currentUser.displayName }));
        }
      } else {
        setVerifiedUser(null);
      }
    });
    return () => unsubscribe();
  }, []);

  const normalizedInputEmail = otpState.email.trim().toLowerCase();
  const isGoogleSessionVerified = Boolean(
    verifiedUser?.email && normalizedInputEmail === verifiedUser.email.trim().toLowerCase()
  );
  const isStoredOtpVerified = Boolean(
    storedVerified?.email && normalizedInputEmail === storedVerified.email
  );
  const isAlreadyVerified =
    otpState.isVerified || isGoogleSessionVerified || isStoredOtpVerified;

  const handleEmailBlur = async () => {
    const cleanEmail = otpState.email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@') || isAlreadyVerified) return;
    try {
      const check = await getEmailVerificationStatus(cleanEmail);
      if (check?.verified) {
        const saved = saveStoredVerifiedEmail({
          email: cleanEmail,
          verificationToken: check.verificationToken || '',
        });
        setStoredVerified(saved);
        otpState.markVerified(cleanEmail, check.verificationToken || '');
      }
    } catch {
      // Ignore background status lookup errors while typing
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const dispatchEnquiry = async ({ email, verificationToken, idToken }) => {
    await submitCorporateEnquiry({
      ...form,
      email,
      verificationToken,
      idToken,
    });

    const saved = saveStoredVerifiedEmail({
      email,
      verificationToken,
      displayName: form.name,
    });
    if (saved) setStoredVerified(saved);

    if (isFirebaseConfigured) {
      try {
        await saveCorporateEnquiry({
          ...form,
          email,
        });
      } catch (fbErr) {
        console.error('Firestore save error:', fbErr);
        setFirestoreWarning(
          `Email sent, but saving to Firestore collection "${ENQUIRIES_COLLECTION}" failed (${fbErr?.code || fbErr?.message || 'permission denied'}).`
        );
      }
    }

    setSubmittedEmail(email);
    setAwaitingOtpStep(false);
    setForm(INITIAL_FORM);
    otpState.setEmail('');
    otpState.resetOtpState();
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setFirestoreWarning('');
    setSubmittedEmail('');

    const cleanEmail = otpState.email.trim();
    if (!cleanEmail) {
      setSubmitError('Please enter your work email address.');
      return;
    }

    setSubmitting(true);
    try {
      let validToken =
        otpState.verificationToken ||
        (isStoredOtpVerified ? storedVerified.verificationToken : '');

      if (isAlreadyVerified) {
        const idToken =
          isGoogleSessionVerified && verifiedUser ? await verifiedUser.getIdToken() : '';
        await dispatchEnquiry({
          email: cleanEmail,
          verificationToken: validToken,
          idToken,
        });
        return;
      }

      // Check backend verified-emails store before issuing any OTP
      const statusCheck = await getEmailVerificationStatus(cleanEmail).catch(() => null);
      if (statusCheck?.verified) {
        validToken = statusCheck.verificationToken || '';
        const saved = saveStoredVerifiedEmail({
          email: cleanEmail,
          verificationToken: validToken,
          displayName: form.name,
        });
        setStoredVerified(saved);
        otpState.markVerified(cleanEmail, validToken);
        await dispatchEnquiry({
          email: cleanEmail,
          verificationToken: validToken,
          idToken: '',
        });
        return;
      }

      // First-time unverified email: automatically dispatch 6-digit OTP once
      const otpResult = await otpState.requestOtp(cleanEmail);
      if (otpResult?.alreadyVerified) {
        await dispatchEnquiry({
          email: cleanEmail,
          verificationToken: otpResult.verificationToken || '',
          idToken: '',
        });
        return;
      }
      if (otpResult?.ok) {
        setAwaitingOtpStep(true);
      } else if (otpResult?.error) {
        setSubmitError(otpResult.error);
      }
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyAndSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setFirestoreWarning('');

    const verified = await otpState.confirmOtp();
    if (!verified?.ok) {
      return;
    }

    const sessionRecord = saveStoredVerifiedEmail({
      email: verified.email,
      verificationToken: verified.verificationToken,
      displayName: form.name,
    });
    if (sessionRecord) {
      setStoredVerified(sessionRecord);
    }

    setSubmitting(true);
    try {
      await dispatchEnquiry({
        email: otpState.email.trim(),
        verificationToken: verified.verificationToken,
        idToken: '',
      });
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className={`${standalone ? 'py-4 sm:py-6' : 'section-gap scroll-mt-20'} bg-[#F8FAFC]`}
    >
      <div className="page-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5">
          <span className="section-label">Start with a free daily reset</span>
          <h2 className="subheading">
            Bring a moment of balance to work.
          </h2>
          <p className="section-body">
            Begin with the free Daily Sunya Routine Practice Video, then invite us for a monthly in-office session.
          </p>

          <div className="mt-8 space-y-3.5 border-t border-gray-200/80 pt-7">
            <div className="flex items-center gap-3 text-sm font-medium text-[#111827]">
              <Sparkles className="h-4 w-4 text-[#15803d]" />
              <span>{SITE_META.studioName}</span>
            </div>
            <a
              href={`mailto:${SITE_META.email}`}
              className="flex items-center gap-3 text-sm text-[#374151] hover:text-[#15803d] transition-colors"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#15803d]" />
              <span className="break-all">{SITE_META.email}</span>
            </a>
            <a
              href={SITE_META.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-[#374151] hover:text-[#15803d] transition-colors"
            >
              <InstagramIcon className="h-4 w-4 shrink-0 text-[#15803d]" />
              <span>{SITE_META.instagramHandle}</span>
            </a>
            <a
              href={`tel:${SITE_META.phone}`}
              className="flex items-center gap-3 text-sm font-medium text-[#111827] hover:text-[#15803d] transition-colors"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#15803d]" />
              <span>{SITE_META.phone}</span>
            </a>
          </div>

          <a
            href={SITE_META.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 sm:mt-8 flex items-center gap-3.5 sm:gap-4 rounded-2xl border border-gray-200 bg-white p-3.5 sm:p-4 hover:border-[#15803d]/35 transition-all group"
          >
            <span className="inline-flex h-11 w-11 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#15803d] group-hover:bg-[#111827] group-hover:text-white transition-colors">
              <InstagramIcon className="h-5 w-5 sm:h-6 sm:w-6" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium text-[#111827] flex items-center gap-1.5">
                <span>View {SITE_META.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#15803d]" />
              </div>
              <p className="mt-0.5 text-xs text-[#64748b] leading-relaxed">
                {SITE_META.qrCaption}
              </p>
            </div>
          </a>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-gray-200 bg-white p-5 sm:p-8">
          <span className="section-label mb-2">Workplace enquiry</span>
          <h3 className="text-2xl sm:text-3xl font-normal tracking-tight text-[#111827]">
            {awaitingOtpStep ? 'Verify your email' : 'Request the Reset for your team'}
          </h3>
          <p className="mt-2 text-sm text-[#64748b]">
            {awaitingOtpStep
              ? `We automatically sent a 6-digit verification code to ${otpState.email}. Enter it below to complete your enquiry.`
              : 'Submit your workplace details to receive an under-review confirmation from noreply@sifworld.com.'}
          </p>

          {submittedEmail && (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
              <div>
                <div className="font-medium">
                  Enquiry received &amp; under review for {submittedEmail}
                </div>
                <p className="mt-0.5 text-xs text-emerald-800">
                  We sent an under-review confirmation from noreply@sifworld.com to your inbox and
                  notified {SITE_META.studioName}.
                </p>
              </div>
            </div>
          )}

          {submitError && (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-800">
              <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
              <span>{submitError}</span>
            </div>
          )}

          {firestoreWarning && (
            <div className="mt-4 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
              <AlertCircle className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
              <span>{firestoreWarning}</span>
            </div>
          )}

          {awaitingOtpStep ? (
            <form onSubmit={handleVerifyAndSubmit} className="mt-6 space-y-5">
              <div className="rounded-2xl border border-emerald-200 bg-[#F0FDF4] p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#15803d]">
                    <ShieldCheck className="h-4 w-4 shrink-0" />
                    <span>First-time email verification</span>
                  </div>
                  <span className="text-xs text-[#64748b] truncate">{otpState.email}</span>
                </div>

                <div>
                  <label htmlFor="enquiry-otp" className="block text-xs font-medium text-[#374151] mb-1.5">
                    6-Digit Verification Code
                  </label>
                  <input
                    id="enquiry-otp"
                    type="text"
                    inputMode="numeric"
                    autoFocus
                    maxLength={6}
                    value={otpState.otp}
                    onChange={(e) =>
                      otpState.setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))
                    }
                    placeholder="Enter 6-digit code"
                    className={`${INPUT_CLASS} text-center text-lg tracking-[0.3em] font-semibold py-3`}
                  />
                </div>

                {otpState.errorMsg && (
                  <p className="text-xs text-red-700 flex items-start gap-1.5">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                    <span>{otpState.errorMsg}</span>
                  </p>
                )}

                <div className="flex items-center justify-between text-xs pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setAwaitingOtpStep(false);
                      setSubmitError('');
                    }}
                    className="inline-flex items-center gap-1 font-medium text-[#4b5563] hover:text-[#111827] cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Edit details
                  </button>

                  <button
                    type="button"
                    onClick={() => otpState.requestOtp(otpState.email)}
                    disabled={otpState.sending || otpState.cooldown > 0}
                    className="font-medium text-[#15803d] hover:underline cursor-pointer disabled:opacity-50 disabled:no-underline disabled:cursor-not-allowed"
                  >
                    {otpState.sending
                      ? 'Sending code...'
                      : otpState.cooldown > 0
                        ? `Resend code in ${otpState.cooldown}s`
                        : 'Resend code'}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting || otpState.verifying || otpState.otp.length !== 6}
                className="blur-btn w-full disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {otpState.verifying || submitting
                  ? 'Verifying & Submitting...'
                  : 'Verify & Submit Enquiry'}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleFormSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="company" className="block text-xs font-medium text-[#374151] mb-1.5">
                    Company / Organization
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    required
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Acme Technologies"
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label htmlFor="name" className="block text-xs font-medium text-[#374151] mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="HR / Wellness Lead"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#374151]">
                    Work Email
                  </label>
                  {isAlreadyVerified && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Verified
                    </span>
                  )}
                </div>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={otpState.email}
                  onChange={(e) => {
                    otpState.setEmail(e.target.value);
                    setSubmitError('');
                  }}
                  onBlur={handleEmailBlur}
                  placeholder="you@company.com"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="teamSize" className="block text-xs font-medium text-[#374151] mb-1.5">
                    Team Size
                  </label>
                  <select
                    id="teamSize"
                    name="teamSize"
                    value={form.teamSize}
                    onChange={handleChange}
                    className={INPUT_CLASS}
                  >
                    <option>10–25 employees</option>
                    <option>25–100 employees</option>
                    <option>100–500 employees</option>
                    <option>500+ employees</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="program" className="block text-xs font-medium text-[#374151] mb-1.5">
                    Interested In
                  </label>
                  <select
                    id="program"
                    name="program"
                    value={form.program}
                    onChange={handleChange}
                    className={INPUT_CLASS}
                  >
                    <option>Free Daily Sunya Routine Practice Video</option>
                    <option>Monthly Sunya Corporate Reset (In-Office)</option>
                    <option>Free Daily Video + Monthly Corporate Reset</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-medium text-[#374151] mb-1.5">
                  Notes or Preferred Schedule (Optional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="City, preferred dates, or workplace wellness goals..."
                  className={`${INPUT_CLASS} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={submitting || otpState.sending}
                className="blur-btn w-full mt-2 disabled:opacity-60"
              >
                {otpState.sending
                  ? 'Sending verification code...'
                  : submitting
                    ? 'Submitting enquiry...'
                    : 'Enquire Now'}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
