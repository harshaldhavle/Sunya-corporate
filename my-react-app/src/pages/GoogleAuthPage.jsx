import { useState, useEffect, useCallback, useRef } from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  LogOut,
  AlertCircle,
  Lock,
  Globe,
  FileText,
  Mail,
} from 'lucide-react';
import EmailOtpField from '../components/EmailOtpField';
import { useEmailOtp } from '../hooks/useEmailOtp';
import { sendWelcomeEmail } from '../lib/emailApi';
import { SITE_META } from '../data/corporateData';
import {
  isFirebaseConfigured,
  subscribeToAuth,
  signInWithGoogle,
  signOutUser,
  getCorporateUserVerification,
  markCorporateUserVerified,
  USERS_COLLECTION,
} from '../lib/firebase';

const autoOtpSentUids = new Set();

function UserAvatar({ user }) {
  const [imgFailed, setImgFailed] = useState(false);
  const initial = (user?.displayName || user?.email || 'U')[0].toUpperCase();

  if (user?.photoURL && !imgFailed) {
    return (
      <img
        src={user.photoURL}
        alt={user.displayName || 'Google user'}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-12 w-12 shrink-0 rounded-full border border-gray-200 object-cover"
      />
    );
  }

  return (
    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#2b245d] text-white text-sm font-medium">
      {initial}
    </span>
  );
}

export default function GoogleAuthPage({ onNavigate }) {
  const [authTab, setAuthTab] = useState('google');
  const [user, setUser] = useState(null);
  const [checkingStatus, setCheckingStatus] = useState(false);
  const [corporateVerified, setCorporateVerified] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [firestoreWarning, setFirestoreWarning] = useState('');
  const [welcomeNotice, setWelcomeNotice] = useState('');
  const userRef = useRef(null);

  const handleOtpVerified = useCallback(async ({ email, verificationToken }) => {
    setError('');
    setFirestoreWarning('');
    const currentUser = userRef.current;

    let welcomeSent = false;
    try {
      const idToken = currentUser ? await currentUser.getIdToken() : '';
      const res = await sendWelcomeEmail({
        email,
        name: currentUser?.displayName || '',
        idToken,
        verificationToken,
      });
      if (res?.sent) {
        welcomeSent = true;
        setWelcomeNotice(
          `Welcome email sent to ${email} from noreply@sifworld.com.`
        );
      } else if (res?.alreadySent) {
        welcomeSent = true;
      }
    } catch (err) {
      setError(
        err?.message ||
          'Email verified, but sending the welcome email failed. Make sure npm run server is running.'
      );
    }

    if (currentUser) {
      try {
        await markCorporateUserVerified({
          uid: currentUser.uid,
          email: currentUser.email || email,
          displayName: currentUser.displayName || '',
          photoURL: currentUser.photoURL || '',
          welcomeEmailSent: welcomeSent,
        });
      } catch (fbErr) {
        setFirestoreWarning(
          `Verified locally, but saving to Firestore collection "${USERS_COLLECTION}" failed (${fbErr?.code || fbErr?.message || 'permission denied'}).`
        );
      }
      setCorporateVerified(true);
    }
  }, []);

  const otpState = useEmailOtp('', handleOtpVerified);
  const {
    setEmail: setOtpEmail,
    requestOtp: sendOtpToEmail,
    resetOtpState,
  } = otpState;
  const otpRef = useRef({
    setEmail: setOtpEmail,
    requestOtp: sendOtpToEmail,
    resetOtpState,
  });

  useEffect(() => {
    otpRef.current = {
      setEmail: setOtpEmail,
      requestOtp: sendOtpToEmail,
      resetOtpState,
    };
  }, [setOtpEmail, sendOtpToEmail, resetOtpState]);

  useEffect(() => {
    const unsubscribe = subscribeToAuth(async (currentUser) => {
      userRef.current = currentUser;
      setUser(currentUser);
      setFirestoreWarning('');

      if (!currentUser) {
        setCorporateVerified(false);
        setCheckingStatus(false);
        otpRef.current.resetOtpState();
        return;
      }

      setCheckingStatus(true);
      const status = await getCorporateUserVerification(currentUser.uid);
      setCorporateVerified(status.verified);
      if (status.permissionError) {
        setFirestoreWarning(
          `Could not check Firestore collection "${USERS_COLLECTION}" (${status.permissionError}). Please verify via OTP below.`
        );
      }
      if (!status.verified && currentUser.email) {
        otpRef.current.setEmail(currentUser.email);
        if (!autoOtpSentUids.has(currentUser.uid)) {
          autoOtpSentUids.add(currentUser.uid);
          otpRef.current.requestOtp(currentUser.email);
        }
      }
      setCheckingStatus(false);
    });

    return () => unsubscribe();
  }, []);

  const handleGoogleSignIn = async () => {
    setError('');
    setWelcomeNotice('');
    setFirestoreWarning('');
    setLoading(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setError(err?.message || 'Unable to sign in with Google.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    if (user?.uid) {
      autoOtpSentUids.delete(user.uid);
    }
    setError('');
    setWelcomeNotice('');
    setFirestoreWarning('');
    await signOutUser();
  };

  return (
    <section className="section-gap bg-[#F8F7FC] animate-page-in min-h-[75vh]">
      <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#2b245d] hover:underline cursor-pointer mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Google Sign-In + First-Time Email OTP Verification */}
          <div className="lg:col-span-6 rounded-2xl border border-gray-200 bg-white p-8 sm:p-10 shadow-xs">
            {!user && (
              <div className="inline-flex rounded-full bg-[#F8F7FC] p-1 border border-gray-200 mb-6">
                <button
                  type="button"
                  onClick={() => setAuthTab('google')}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition cursor-pointer ${
                    authTab === 'google'
                      ? 'bg-[#2b245d] text-white'
                      : 'text-[#4b5563] hover:text-[#111827]'
                  }`}
                >
                  Google Sign-In
                </button>
                <button
                  type="button"
                  onClick={() => setAuthTab('email')}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition cursor-pointer ${
                    authTab === 'email'
                      ? 'bg-[#2b245d] text-white'
                      : 'text-[#4b5563] hover:text-[#111827]'
                  }`}
                >
                  Email OTP (AWS SES)
                </button>
              </div>
            )}

            {user ? (
              checkingStatus ? (
                <div className="py-10 text-center text-sm text-[#64748b]">
                  Checking verification status...
                </div>
              ) : corporateVerified ? (
                <>
                  <span className="section-label">Verified Account</span>
                  <h1 className="text-2xl sm:text-3xl font-normal tracking-tight text-[#111827]">
                    You&apos;re signed in
                  </h1>

                  <div className="mt-7 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6">
                    <div className="flex items-center gap-4">
                      <UserAvatar user={user} />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                          <CheckCircle2 className="h-4 w-4" />
                          <span>Google &amp; Email Verified</span>
                        </div>
                        <div className="text-base font-medium text-[#111827] truncate">
                          {user.displayName || 'Signed-in User'}
                        </div>
                        <div className="text-xs text-[#64748b] truncate">{user.email}</div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-[#111827] hover:bg-gray-50 cursor-pointer transition"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign out
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <span className="section-label">Step 2 of 2 · First-Time Verification</span>
                  <h1 className="text-2xl sm:text-3xl font-normal tracking-tight text-[#111827]">
                    Verify your email
                  </h1>
                  <p className="mt-2 text-sm text-[#64748b] leading-relaxed">
                    Google account selected. Complete your one-time email verification via AWS SES
                    to finish signing up and receive your welcome email.
                  </p>

                  <div className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-gray-200 bg-[#F8F7FC] p-3.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <UserAvatar user={user} />
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-[#111827] truncate">
                          {user.displayName || 'Google Account'}
                        </div>
                        <div className="text-xs text-[#64748b] truncate">{user.email}</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="shrink-0 text-xs font-medium text-[#2b245d] hover:underline cursor-pointer"
                    >
                      Switch account
                    </button>
                  </div>

                  <div className="mt-6">
                    <EmailOtpField
                      id="first-time-verify-email"
                      hideEmailInput
                      otpState={otpState}
                    />
                  </div>
                </>
              )
            ) : authTab === 'google' ? (
              <>
                <span className="section-label">Step 1 of 2 · Firebase Authentication</span>
                <h1 className="text-2xl sm:text-3xl font-normal tracking-tight text-[#111827]">
                  Sign in with Google
                </h1>
                <p className="mt-2.5 text-sm text-[#64748b] leading-relaxed">
                  First-time users sign in with Google and verify their email via a 6-digit code to
                  activate their{' '}
                  <strong className="font-medium text-[#111827]">{SITE_META.programTitle}</strong>{' '}
                  account.
                </p>

                <div className="mt-8 space-y-4">
                  <button
                    type="button"
                    onClick={handleGoogleSignIn}
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-3 rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-[#111827] shadow-2xs hover:bg-gray-50 hover:border-gray-400 transition cursor-pointer disabled:opacity-60"
                  >
                    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                      />
                    </svg>
                    <span>{loading ? 'Connecting to Google...' : 'Continue with Google'}</span>
                  </button>

                  {!isFirebaseConfigured && (
                    <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
                      <AlertCircle className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
                      <div>
                        Firebase keys are not set yet. Add <code>VITE_FIREBASE_*</code> values in{' '}
                        <code>my-react-app/.env</code> to activate live Google Sign-In.
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <span className="section-label">AWS SES Verification</span>
                <h1 className="text-2xl sm:text-3xl font-normal tracking-tight text-[#111827]">
                  Verify your work email
                </h1>
                <p className="mt-2.5 text-sm text-[#64748b] leading-relaxed">
                  Receive a 6-digit one-time verification code sent via Amazon SES.
                </p>

                <div className="mt-7">
                  <EmailOtpField
                    id="auth-email-otp"
                    label="Work Email Address"
                    placeholder="you@company.com"
                    otpState={otpState}
                  />
                </div>

                {otpState.isVerified && (
                  <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-900 flex items-center gap-3">
                    <Mail className="h-5 w-5 text-emerald-600 shrink-0" />
                    <div>
                      <div className="font-medium">Email verified</div>
                      <div className="text-xs text-emerald-800">{otpState.email}</div>
                    </div>
                  </div>
                )}
              </>
            )}

            {welcomeNotice && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                <span>{welcomeNotice}</span>
              </div>
            )}

            {error && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-800">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {firestoreWarning && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
                <AlertCircle className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
                <span>{firestoreWarning}</span>
              </div>
            )}

            <p className="text-xs text-[#64748b] mt-6 leading-relaxed">
              By continuing, you agree to our{' '}
              <button
                type="button"
                onClick={() => onNavigate('/terms')}
                className="text-[#2b245d] underline cursor-pointer bg-transparent border-0 p-0"
              >
                Terms of Service
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => onNavigate('/privacy-policy')}
                className="text-[#2b245d] underline cursor-pointer bg-transparent border-0 p-0"
              >
                Privacy Policy
              </button>
              .
            </p>
          </div>

          {/* Right: Google OAuth App Verification Details */}
          <div className="lg:col-span-6 rounded-2xl border border-gray-200 bg-white p-8 sm:p-10 shadow-xs space-y-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#2b245d]">
              <ShieldCheck className="h-4 w-4" />
              <span>Google OAuth Verification Overview</span>
            </div>

            <div>
              <h2 className="text-xl font-normal text-[#111827]">
                Application Identity &amp; Data Usage
              </h2>
              <p className="mt-2 text-sm text-[#64748b] leading-relaxed">
                This page provides transparency details required for Google Cloud OAuth consent
                screen verification, Firebase Authentication, and AWS SES email verification.
              </p>
            </div>

            <dl className="divide-y divide-gray-100 border-y border-gray-100 text-sm">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#64748b]">App Name</dt>
                <dd className="font-medium text-[#111827] text-right">{SITE_META.programTitle}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#64748b]">Organization</dt>
                <dd className="font-medium text-[#111827] text-right">
                  {SITE_META.foundationName}
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#64748b] flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5 text-[#2b245d]" />
                  Authorized Domain
                </dt>
                <dd className="font-medium text-[#111827] text-right">{SITE_META.domain}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#64748b] flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5 text-[#2b245d]" />
                  Requested Scopes
                </dt>
                <dd className="font-mono text-xs text-[#2b245d] text-right">
                  openid, email, profile
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#64748b]">Support Email</dt>
                <dd className="font-medium text-[#111827] text-right break-all">
                  {SITE_META.email}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('/privacy-policy')}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F2FF] px-4 py-2 text-xs font-medium text-[#2b245d] hover:bg-[#ebe7ff] transition cursor-pointer"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/terms')}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F2FF] px-4 py-2 text-xs font-medium text-[#2b245d] hover:bg-[#ebe7ff] transition cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" />
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
