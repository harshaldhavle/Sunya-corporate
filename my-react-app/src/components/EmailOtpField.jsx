import { CheckCircle2, MailCheck, AlertCircle } from 'lucide-react';

const INPUT_CLASS =
  'w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#2b245d] focus:ring-2 focus:ring-[#2b245d]/10 focus:outline-none transition';

export default function EmailOtpField({
  id = 'email',
  label = 'Work Email',
  placeholder = 'you@company.com',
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

          <div className="flex gap-2">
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
                className="shrink-0 rounded-xl border border-[#2b245d] bg-[#F4F2FF] px-3.5 py-2 text-xs font-medium text-[#2b245d] hover:bg-[#eae6ff] transition cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed"
              >
                {sending
                  ? 'Sending...'
                  : cooldown > 0
                    ? `Resend (${cooldown}s)`
                    : otpSent
                      ? 'Resend OTP'
                      : 'Send OTP'}
              </button>
            )}
          </div>
        </div>
      )}

      {(hideEmailInput || otpSent) && !effectiveVerified && (
        <div className="rounded-xl border border-[#2b245d]/15 bg-[#F8F7FC] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#2b245d]">
            <span className="flex items-center gap-2">
              <MailCheck className="h-4 w-4 shrink-0" />
              <span>
                {sending
                  ? `Sending verification code to ${email}...`
                  : `Enter the 6-digit code sent to ${email || 'your email'}`}
              </span>
            </span>
          </div>

          <div className="flex gap-2">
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
              className="shrink-0 rounded-xl bg-[#2b245d] px-4 py-2 text-xs font-medium text-white hover:bg-[#3d3578] transition cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed"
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
                className="text-xs font-medium text-[#2b245d] hover:underline cursor-pointer disabled:opacity-50 disabled:no-underline disabled:cursor-not-allowed"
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
