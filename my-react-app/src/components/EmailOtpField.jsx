import { CheckCircle2, MailCheck, AlertCircle } from 'lucide-react';

const INPUT_CLASS =
  'w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#15803d] focus:ring-2 focus:ring-[#15803d]/10 focus:outline-none transition';

export default function EmailOtpField({
  id = 'email',
  label = 'Work Email',
  placeholder = 'you@company.com',
  actionLabel = 'Send OTP',
  hideEmailInput = false,
  sessionVerified = false,
  otpState,
}) {
  const {
    email,
    setEmail,
    otp,
    setOtp,
    otpSent,
    isVerified,
    cooldown,
    sending,
    verifying,
    statusMsg,
    errorMsg,
    requestOtp,
    confirmOtp,
  } = otpState;

  const effectiveVerified = isVerified || sessionVerified;

  const handleEmailKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (!effectiveVerified && !sending && cooldown <= 0) {
        requestOtp();
      }
    }
  };

  const handleOtpKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (!verifying && otp.length === 6) {
        confirmOtp();
      }
    }
  };

  return (
    <div className="space-y-3">
      {!hideEmailInput && (
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor={id} className="block text-xs font-medium text-[#374151]">
              {label}
            </label>
            {effectiveVerified && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Verified
              </span>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              id={id}
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={handleEmailKeyDown}
              placeholder={placeholder}
              className={INPUT_CLASS}
            />
            {!effectiveVerified && (
              <button
                type="button"
                onClick={() => requestOtp()}
                disabled={sending || cooldown > 0}
                className="w-full sm:w-auto shrink-0 rounded-xl border border-[#15803d] bg-[#F0FDF4] px-3.5 py-2.5 text-xs font-medium text-[#15803d] hover:bg-emerald-100/80 transition cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed"
              >
                {sending
                  ? 'Checking...'
                  : cooldown > 0
                    ? `Resend (${cooldown}s)`
                    : otpSent
                      ? 'Resend OTP'
                      : actionLabel}
              </button>
            )}
          </div>
        </div>
      )}

      {(hideEmailInput || otpSent) && !effectiveVerified && (
        <div className="rounded-xl border border-emerald-200 bg-[#F0FDF4] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#15803d]">
            <span className="flex items-center gap-2">
              <MailCheck className="h-4 w-4 shrink-0" />
              <span>
                {sending
                  ? `Sending verification code to ${email}...`
                  : `Enter the 6-digit code sent to ${email || 'your email'}`}
              </span>
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              onKeyDown={handleOtpKeyDown}
              placeholder="6-digit code"
              aria-label="6-digit email verification code"
              className={`${INPUT_CLASS} tracking-[0.22em] font-medium`}
            />
            <button
              type="button"
              onClick={confirmOtp}
              disabled={verifying || otp.length !== 6}
              className="w-full sm:w-auto shrink-0 rounded-xl bg-[#111827] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#15803d] transition cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed"
            >
              {verifying ? 'Checking...' : 'Verify'}
            </button>
          </div>

          {hideEmailInput && (
            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => requestOtp()}
                disabled={sending || cooldown > 0}
                className="text-xs font-medium text-[#15803d] hover:underline cursor-pointer disabled:opacity-50 disabled:no-underline disabled:cursor-not-allowed"
              >
                {sending
                  ? 'Sending code...'
                  : cooldown > 0
                    ? `Resend code in ${cooldown}s`
                    : 'Resend code'}
              </button>
            </div>
          )}
        </div>
      )}

      {statusMsg && !errorMsg && (
        <p className="text-xs text-emerald-700 flex items-center gap-1.5">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
          <span>{statusMsg}</span>
        </p>
      )}

      {errorMsg && (
        <p className="text-xs text-red-700 flex items-start gap-1.5">
          <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </p>
      )}
    </div>
  );
}
