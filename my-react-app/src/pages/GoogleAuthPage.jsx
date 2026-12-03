import { useState, useEffect, useCallback, useRef } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  LogOut,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import EmailOtpField from '../components/EmailOtpField';
import { useEmailOtp } from '../hooks/useEmailOtp';
import {
  getEmailVerificationStatus,
  sendWelcomeEmail,
  syncVerifiedGoogleAccount,
} from '../lib/emailApi';
import {
  readStoredVerifiedEmail,
  saveStoredVerifiedEmail,
  clearStoredVerifiedEmail,
} from '../lib/verifiedStorage';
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
        alt={user.displayName || 'User'}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-11 w-11 shrink-0 rounded-full border border-gray-200 object-cover"
      />
    );
  }

  return (
    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#111827] text-white text-sm font-medium">
      {initial}
    </span>
  );
}

export default function GoogleAuthPage({ onNavigate }) {
  const [useEmailMode, setUseEmailMode] = useState(false);
  const [user, setUser] = useState(null);
  const [emailSession, setEmailSession] = useState(() => readStoredVerifiedEmail());
  const [checkingStatus, setCheckingStatus] = useState(false);
  const [corporateVerified, setCorporateVerified] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [welcomeNotice, setWelcomeNotice] = useState('');
  const userRef = useRef(null);

  const handleOtpVerified = useCallback(
    async ({ email, verificationToken, alreadyVerified = false }) => {
      setError('');
      const currentUser = userRef.current;

      const saved = saveStoredVerifiedEmail({
        email,
        verificationToken,
        displayName: currentUser?.displayName || '',
      });
      if (!currentUser && saved) {
        setEmailSession(saved);
      }

      let welcomeSent = alreadyVerified;
      if (!alreadyVerified) {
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
            setWelcomeNotice(`A welcome email has been sent to ${email}.`);
          } else if (res?.alreadySent) {
            welcomeSent = true;
          }
        } catch (err) {
          setError(
            err?.message ||
              'Verified, but unable to send the welcome email right now.'
          );
        }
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
          console.warn(`Unable to update ${USERS_COLLECTION}:`, fbErr);
        }
        setCorporateVerified(true);
      }
    },
    []
  );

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

      if (!currentUser) {
        setCorporateVerified(false);
        setCheckingStatus(false);
        otpRef.current.resetOtpState();
        return;
      }

      setCheckingStatus(true);
      const [fsStatus, apiStatus] = await Promise.all([
        getCorporateUserVerification(currentUser.uid),
        currentUser.email
          ? getEmailVerificationStatus(currentUser.email).catch(() => ({ verified: false }))
          : Promise.resolve({ verified: false }),
      ]);
      const localStored = currentUser.email
        ? readStoredVerifiedEmail(currentUser.email)
        : null;

      const isAlreadyVerified = Boolean(
        fsStatus.verified || apiStatus?.verified || localStored
      );

      if (isAlreadyVerified && currentUser.email) {
        setCorporateVerified(true);
        let resolvedToken = apiStatus?.verificationToken || localStored?.verificationToken || '';

        // Backfill persistent server verification store for existing Google users
        if (!apiStatus?.verified) {
          try {
            const idToken = await currentUser.getIdToken();
            const synced = await syncVerifiedGoogleAccount(currentUser.email, idToken);
            if (synced?.verificationToken) {
              resolvedToken = synced.verificationToken;
            }
          } catch {
            // Non-fatal if server sync is temporarily unreachable
          }
        }

        // Backfill Firestore record if the user verified earlier via OTP or another device
        if (!fsStatus.verified) {
          markCorporateUserVerified({
            uid: currentUser.uid,
            email: currentUser.email,
            displayName: currentUser.displayName || '',
            photoURL: currentUser.photoURL || '',
            welcomeEmailSent: true,
          }).catch(() => {});
        }

        saveStoredVerifiedEmail({
          email: currentUser.email,
          verificationToken: resolvedToken,
          displayName: currentUser.displayName || '',
        });
      } else {
        setCorporateVerified(false);
        if (currentUser.email) {
          otpRef.current.setEmail(currentUser.email);
          if (!autoOtpSentUids.has(currentUser.uid)) {
            autoOtpSentUids.add(currentUser.uid);
            otpRef.current.requestOtp(currentUser.email);
          }
        }
      }
      setCheckingStatus(false);
    });

    return () => unsubscribe();
  }, []);

  const handleGoogleSignIn = async () => {
    setError('');
    setWelcomeNotice('');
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
    clearStoredVerifiedEmail();
    setEmailSession(null);
    setUseEmailMode(false);
    otpRef.current.resetOtpState();
    setError('');
    setWelcomeNotice('');
    if (user) {
      await signOutUser();
    }
  };

  const activeMember = user || (emailSession
    ? {
        displayName: emailSession.displayName || 'Verified Member',
        email: emailSession.email,
        photoURL: '',
      }
    : null);
  const isMemberVerified = user ? corporateVerified : Boolean(emailSession);

  return (
    <section className="bg-[#F8FAFC] animate-page-in min-h-[calc(100vh-4rem)] pt-12 pb-12 sm:py-20 flex flex-col justify-center">
      <div className="mx-auto w-full max-w-[440px] px-4 sm:px-5">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748b] hover:text-[#111827] cursor-pointer mb-5 sm:mb-6 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to {SITE_META.programTitle}
        </button>

        <div className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-10">
          <div className="text-center mb-7">
            <img
              src="/sif-logo.webp"
              alt="SIFworld"
              className="h-11 w-auto mx-auto object-contain mb-4"
            />

            {activeMember ? (
              user && checkingStatus ? (
                <>
                  <h1 className="text-2xl font-normal tracking-tight text-[#111827]">
                    Checking account
                  </h1>
                  <p className="mt-2 text-sm text-[#64748b]">Just a moment...</p>
                </>
              ) : isMemberVerified ? (
                <>
                  <h1 className="text-2xl font-normal tracking-tight text-[#111827]">
                    Welcome back
                  </h1>
                  <p className="mt-2 text-sm text-[#64748b]">
                    Your {SITE_META.programTitle} account is verified.
                  </p>
                </>
              ) : (
                <>
                  <h1 className="text-2xl font-normal tracking-tight text-[#111827]">
                    Verify your email
                  </h1>
                  <p className="mt-2 text-sm text-[#64748b]">
                    Enter the 6-digit code sent to your inbox to finish signing up.
                  </p>
                </>
              )
            ) : useEmailMode ? (
              <>
                <h1 className="text-2xl font-normal tracking-tight text-[#111827]">
                  Sign in with work email
                </h1>
                <p className="mt-2 text-sm text-[#64748b]">
                  First-time users verify once with a 6-digit code. Returning emails sign in directly.
                </p>
              </>
            ) : (
              <>
                <h1 className="text-2xl font-normal tracking-tight text-[#111827]">
                  Sign in to continue
                </h1>
                <p className="mt-2 text-sm text-[#64748b]">
                  Simple, calm access for your workplace wellness journey.
                </p>
              </>
            )}
          </div>

          {activeMember ? (
            user && checkingStatus ? (
              <div className="py-6 text-center text-xs text-[#9ca3af]">
                Loading...
              </div>
            ) : isMemberVerified ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3.5 rounded-2xl border border-gray-100 bg-[#F8FAFC] p-4">
                  <UserAvatar user={activeMember} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Verified</span>
                    </div>
                    <div className="text-sm font-medium text-[#111827] truncate">
                      {activeMember.displayName || 'Member'}
                    </div>
                    <div className="text-xs text-[#64748b] truncate">{activeMember.email}</div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('/enquire')}
                  className="blur-btn w-full"
                >
                  Request Corporate Session
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-[#4b5563] hover:bg-gray-50 hover:text-[#111827] cursor-pointer transition"
                >
                  <LogOut className="h-4 w-4" />
                  Sign out
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-gray-100 bg-[#F8FAFC] px-4 py-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <UserAvatar user={activeMember} />
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[#111827] truncate">
                        {activeMember.displayName || 'Google Account'}
                      </div>
                      <div className="text-xs text-[#64748b] truncate">{activeMember.email}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="shrink-0 text-xs font-medium text-[#15803d] hover:underline cursor-pointer"
                  >
                    Change
                  </button>
                </div>

                <EmailOtpField
                  id="first-time-verify-email"
                  hideEmailInput
                  otpState={otpState}
                />
              </div>
            )
          ) : useEmailMode ? (
            <div className="space-y-4">
              <EmailOtpField
                id="auth-email-otp"
                label="Work Email"
                placeholder="you@company.com"
                actionLabel="Continue"
                otpState={otpState}
              />

              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setUseEmailMode(false);
                    setError('');
                  }}
                  className="text-xs font-medium text-[#64748b] hover:text-[#15803d] hover:underline cursor-pointer"
                >
                  Use Google Sign-In instead
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={loading || !isFirebaseConfigured}
                className="w-full inline-flex items-center justify-center gap-3 rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-medium text-[#111827] hover:bg-gray-50 hover:border-gray-300 transition cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed"
              >
                <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" aria-hidden="true">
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
                <span>{loading ? 'Signing in...' : 'Continue with Google'}</span>
              </button>

              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setUseEmailMode(true);
                    setError('');
                  }}
                  className="text-xs font-medium text-[#64748b] hover:text-[#15803d] hover:underline cursor-pointer"
                >
                  Or verify with work email
                </button>
              </div>
            </div>
          )}

          {welcomeNotice && (
            <div className="mt-5 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
              <span>{welcomeNotice}</span>
            </div>
          )}

          {error && (
            <div className="mt-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800">
              <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <p className="mt-7 text-center text-[11px] text-[#9ca3af] leading-relaxed">
            By continuing, you agree to our{' '}
            <button
              type="button"
              onClick={() => onNavigate('/terms')}
              className="text-[#4b5563] underline cursor-pointer bg-transparent border-0 p-0"
            >
              Terms
            </button>{' '}
            and{' '}
            <button
              type="button"
              onClick={() => onNavigate('/privacy-policy')}
              className="text-[#4b5563] underline cursor-pointer bg-transparent border-0 p-0"
            >
              Privacy Policy
            </button>
            .
          </p>
        </div>

        <p className="mt-5 text-center text-[11px] text-[#9ca3af]">
          {SITE_META.foundationName} · {SITE_META.domain}
        </p>
      </div>
    </section>
  );
}
