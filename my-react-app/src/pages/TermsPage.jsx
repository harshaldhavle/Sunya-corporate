import { ArrowLeft, FileText } from 'lucide-react';
import { SITE_META } from '../data/corporateData';

export default function TermsPage({ onNavigate }) {
  return (
    <section className="pt-12 pb-12 sm:py-16 bg-white animate-page-in">
      <div className="mx-auto max-w-[900px] px-5 sm:px-8">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#15803d] hover:underline cursor-pointer mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </button>

        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#15803d]">
          <FileText className="h-4 w-4" />
          <span>Service Guidelines</span>
        </div>

        <h1 className="subheading mt-3">Terms of Service</h1>
        <p className="mt-3 text-sm text-[#64748b]">
          Effective Date: November 30, 2026 · {SITE_META.foundationName} ({SITE_META.domain})
        </p>

        <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-[#374151] border-t border-gray-100 pt-8">
          <section>
            <h2 className="text-xl font-normal text-[#111827] mb-3">1. Acceptance of Terms</h2>
            <p>
              By accessing <strong>{SITE_META.domain}</strong> or signing in with Google Authentication,
              you agree to these Terms of Service and our{' '}
              <button
                type="button"
                onClick={() => onNavigate('/privacy-policy')}
                className="text-[#2b245d] underline cursor-pointer bg-transparent border-0 p-0"
              >
                Privacy Policy
              </button>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-normal text-[#111827] mb-3">2. Purpose of the Platform</h2>
            <p>
              <strong>{SITE_META.programTitle}</strong> provides workplace mindfulness guidance, daily
              practice routine videos, and enquiry coordination for in-office wellness sessions
              conducted by {SITE_META.studioName} under {SITE_META.foundationName}.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-normal text-[#111827] mb-3">3. Accounts &amp; Authentication</h2>
            <p>
              Optional sign-in is powered by Google Authentication via Firebase. You are responsible for
              maintaining the security of your Google account and providing accurate contact details when
              requesting corporate wellness sessions.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-normal text-[#111827] mb-3">4. Wellness Disclaimer</h2>
            <p>
              Sunya practices focus on gentle body preparation, natural breath observation, reverse
              counting, and stillness for workplace clarity and stress relief. They are non-religious,
              educational wellness practices and do not replace professional medical advice or clinical
              treatment.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-normal text-[#111827] mb-3">5. Intellectual Property</h2>
            <p>
              All Sunya Corporate Reset materials, branding, and SIFworld assets belong to{' '}
              {SITE_META.foundationName} and may be shared internally within participating workplaces as
              permitted.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-normal text-[#111827] mb-3">6. Contact</h2>
            <p>
              Questions regarding these terms may be sent to{' '}
              <a href={`mailto:${SITE_META.email}`} className="text-[#2b245d] underline">
                {SITE_META.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
