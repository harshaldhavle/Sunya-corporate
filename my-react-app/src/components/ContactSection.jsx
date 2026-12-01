import { useState, useEffect, useRef } from 'react';
import {
  Mail,
  Phone,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import InstagramIcon from './InstagramIcon';
import EmailOtpField from './EmailOtpField';
import { useEmailOtp } from '../hooks/useEmailOtp';
import { submitCorporateEnquiry } from '../lib/emailApi';
import {
  isFirebaseConfigured,
  subscribeToAuth,
  getCorporateUserVerification,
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
  'w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#2b245d] focus:ring-2 focus:ring-[#2b245d]/10 focus:outline-none transition';

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [verifiedUser, setVerifiedUser] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [firestoreWarning, setFirestoreWarning] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const otpState = useEmailOtp('');
  const setOtpEmailRef = useRef(otpState.setEmail);

  useEffect(() => {
    setOtpEmailRef.current = otpState.setEmail;
  }, [otpState.setEmail]);

  useEffect(() => {
    const unsubscribe = subscribeToAuth(async (currentUser) => {
      if (!currentUser) {
        setVerifiedUser(null);
        return;
      }
      const status = await getCorporateUserVerification(currentUser.uid);
      if (status.verified && currentUser.email) {
        setVerifiedUser(currentUser);
        setOtpEmailRef.current(currentUser.email);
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
  const isSessionVerified = Boolean(
    verifiedUser?.email && normalizedInputEmail === verifiedUser.email.trim().toLowerCase()
  );
  const canSubmitVerified = otpState.isVerified || isSessionVerified;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setFirestoreWarning('');

    if (!canSubmitVerified) {
      setSubmitError('Please verify your work email with the 6-digit OTP code first.');
      return;
    }

    setSubmitting(true);
    try {
      const cleanEmail = otpState.email.trim();
      const idToken = isSessionVerified && verifiedUser ? await verifiedUser.getIdToken() : '';

      await submitCorporateEnquiry({
        ...form,
        email: cleanEmail,
        verificationToken: otpState.verificationToken,
        idToken,
      });

      if (isFirebaseConfigured) {
        try {
          await saveCorporateEnquiry({
            ...form,
            email: cleanEmail,
          });
        } catch (fbErr) {
          console.error('Firestore save error:', fbErr);
          setFirestoreWarning(
            `Email sent, but saving to Firestore collection "${ENQUIRIES_COLLECTION}" failed (${fbErr?.code || fbErr?.message || 'permission denied'}).`
          );
        }
      }

      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-gap scroll-mt-20 bg-[#F8F7FC]">
      <div className="page-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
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
              <Sparkles className="h-4 w-4 text-[#2b245d]" />
              <span>{SITE_META.studioName}</span>
            </div>
            <a
              href={`mailto:${SITE_META.email}`}
              className="flex items-center gap-3 text-sm text-[#374151] hover:text-[#2b245d] transition-colors"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#2b245d]" />
              <span className="break-all">{SITE_META.email}</span>
            </a>
            <a
              href={SITE_META.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-[#374151] hover:text-[#2b245d] transition-colors"
            >
              <InstagramIcon className="h-4 w-4 shrink-0 text-[#2b245d]" />
              <span>{SITE_META.instagramHandle}</span>
            </a>
            <a
              href={`tel:${SITE_META.phone}`}
              className="flex items-center gap-3 text-sm font-medium text-[#111827] hover:text-[#2b245d] transition-colors"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#2b245d]" />
              <span>{SITE_META.phone}</span>
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4">
            <img
              src="/qr-brochure.png"
              alt="QR code for Sunya Corporate Reset glimpses"
              className="h-20 w-20 shrink-0 rounded-lg border border-gray-100 bg-white p-1 object-contain"
            />
            <div>
              <div className="text-sm font-medium text-[#111827]">Scan to view</div>
              <p className="mt-0.5 text-xs text-[#64748b] leading-relaxed">
                {SITE_META.qrCaption}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-gray-200 bg-white p-7 sm:p-10 shadow-xs">
          <span className="section-label mb-2">Workplace enquiry</span>
          <h3 className="text-2xl sm:text-3xl font-normal tracking-tight text-[#111827]">
            Request the Reset for your team
          </h3>
          <p className="mt-2 text-sm text-[#64748b]">
            Verify your work email via OTP (or use your verified Google session) to submit an enquiry and receive an under-review confirmation from noreply@sifworld.com.
          </p>

          {submitted && (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
              <div>
                <div className="font-medium">
                  Enquiry received &amp; under review for {otpState.email}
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

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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

            <EmailOtpField
              id="contact-email"
              label="Work Email (OTP Verification)"
              placeholder="you@company.com"
              sessionVerified={isSessionVerified}
              otpState={otpState}
            />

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
              disabled={submitting}
              className="blur-btn w-full mt-2 disabled:opacity-60"
            >
              {submitting ? 'Sending via AWS SES...' : 'Enquire Now'}
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
