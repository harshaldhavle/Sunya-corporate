import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { SITE_META } from '../data/corporateData';

export default function PrivacyPolicyPage({ onNavigate }) {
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
          <ShieldCheck className="h-4 w-4" />
          <span>Google OAuth &amp; Firebase Privacy Disclosure</span>
        </div>

        <h1 className="subheading mt-3">Privacy Policy</h1>
        <p className="mt-3 text-sm text-[#64748b]">
          Effective Date: November 30, 2026 · {SITE_META.foundationName} ({SITE_META.domain})
        </p>

        <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-[#374151] border-t border-gray-100 pt-8">
          <section>
            <h2 className="text-xl font-normal text-[#111827] mb-3">1. Overview</h2>
            <p>
              <strong>{SITE_META.programTitle}</strong> ({SITE_META.domain}), operated by{' '}
              <strong>{SITE_META.foundationName}</strong> and{' '}
              <strong>{SITE_META.studioName}</strong>, provides workplace wellness programs including
              the free Daily Sunya Routine Practice Video and Monthly Sunya Corporate Reset sessions.
              This Privacy Policy explains how we collect, use, and protect information when you visit
              our website or sign in using Google Authentication via Firebase.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-normal text-[#111827] mb-3">
              2. Information We Collect via Google Sign-In &amp; Enquiries
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Google OAuth / Firebase Authentication Data:</strong> When you choose to sign
                in with Google, we receive only basic profile information authorized by you through the
                Google OAuth consent screen — specifically your <strong>full name</strong>,{' '}
                <strong>email address</strong>, and <strong>profile picture</strong> (scopes:{' '}
                <code>openid</code>, <code>email</code>, <code>profile</code>).
              </li>
              <li>
                <strong>Workplace Enquiry Information:</strong> When you submit a corporate reset
                enquiry, we collect the company name, contact name, work email, team size, and
                scheduling preferences you voluntarily provide.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-normal text-[#111827] mb-3">
              3. How We Use Google User Data
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>To authenticate your identity securely via Google Firebase Authentication.</li>
              <li>To display your signed-in account details and manage access to corporate wellness resources.</li>
              <li>To respond to workplace session enquiries and coordinate daily routine video sharing.</li>
            </ul>
            <p className="mt-3">
              We <strong>do not</strong> request sensitive Google Workspace scopes (such as Gmail, Drive,
              or Calendar), and we <strong>never sell, rent, or trade</strong> your personal or Google
              user data to third parties or advertisers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-normal text-[#111827] mb-3">
              4. Google API Services User Data Policy Compliance
            </h2>
            <p>
              Use and transfer to any other app of information received from Google APIs will adhere to
              the{' '}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2b245d] underline"
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-normal text-[#111827] mb-3">
              5. Data Storage, Security &amp; Deletion
            </h2>
            <p>
              Authentication sessions are managed securely by Google Firebase Authentication using
              encrypted HTTPS communication. You may revoke access at any time from your{' '}
              <a
                href="https://myaccount.google.com/permissions"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2b245d] underline"
              >
                Google Account Permissions
              </a>{' '}
              page, or request deletion of any stored enquiry or account record by emailing{' '}
              <a href={`mailto:${SITE_META.email}`} className="text-[#2b245d] underline">
                {SITE_META.email}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-normal text-[#111827] mb-3">6. Contact Us</h2>
            <p>
              For privacy questions or data deletion requests, contact{' '}
              <strong>{SITE_META.studioName}</strong> ({SITE_META.foundationName}) at{' '}
              <a href={`mailto:${SITE_META.email}`} className="text-[#2b245d] underline">
                {SITE_META.email}
              </a>{' '}
              or <a href={`tel:${SITE_META.phone}`} className="text-[#2b245d] underline">{SITE_META.phone}</a>.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
