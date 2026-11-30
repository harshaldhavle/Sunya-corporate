import { useState } from 'react';
import {
  Mail,
  Phone,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import InstagramIcon from './InstagramIcon';
import { SITE_META } from '../data/corporateData';

const INITIAL_FORM = {
  company: '',
  name: '',
  email: '',
  teamSize: '25–100 employees',
  program: 'Free Daily Video + Monthly Corporate Reset',
  message: '',
};

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Sunya Corporate Reset Enquiry — ${form.company || 'Workplace Wellness'}`
    );
    const body = encodeURIComponent(
      [
        `Company / Organization: ${form.company}`,
        `Contact Name: ${form.name}`,
        `Work Email: ${form.email}`,
        `Team Size: ${form.teamSize}`,
        `Interested In: ${form.program}`,
        form.message ? `Notes: ${form.message}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    );

    setSubmitted(true);
    window.location.href = `mailto:${SITE_META.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-gap bg-[#F8F7FC]">
      <div className="page-container grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        <div>
          <span className="section-label">Start with a free daily reset</span>
          <h2 className="subheading">
            Bring a moment of balance into your workplace.
          </h2>
          <p className="section-body">
            Begin with the free Daily Sunya Routine Practice Video for your workplace.
          </p>
          <p className="mt-2 text-sm sm:text-base text-[#1f2937]">
            Then invite us for the monthly Sunya Corporate Reset offline session.
          </p>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-4">
            <div className="flex items-center gap-3 text-sm text-[#1f2937]">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4F2FF] text-[#2b245d]">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="font-semibold text-[#111827]">
                {SITE_META.studioName}
              </span>
            </div>

            <a
              href={`mailto:${SITE_META.email}`}
              className="flex items-center gap-3 text-sm text-[#1f2937] hover:text-[#2b245d] transition-colors"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4F2FF] text-[#2b245d]">
                <Mail className="h-4 w-4" />
              </span>
              <span className="break-all">{SITE_META.email}</span>
            </a>

            <a
              href={SITE_META.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-[#1f2937] hover:text-[#2b245d] transition-colors"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4F2FF] text-[#2b245d]">
                <InstagramIcon className="h-4 w-4" />
              </span>
              <span>{SITE_META.instagramHandle}</span>
            </a>

            <a
              href={`tel:${SITE_META.phone}`}
              className="flex items-center gap-3 text-sm font-medium text-[#111827] hover:text-[#2b245d] transition-colors"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4F2FF] text-[#2b245d]">
                <Phone className="h-4 w-4" />
              </span>
              <span>{SITE_META.phone}</span>
            </a>
          </div>

          <div className="mt-6 flex items-center gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
            <img
              src="/qr-brochure.png"
              alt="QR code for Sunya Corporate Reset glimpses"
              className="h-24 w-24 shrink-0 rounded-xl border border-slate-200 bg-white p-1.5 object-contain"
            />
            <div>
              <div className="text-sm font-semibold text-[#111827]">
                Scan to view:
              </div>
              <p className="mt-1 text-xs sm:text-sm text-[#64748b] leading-relaxed">
                {SITE_META.qrCaption}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-10 shadow-xs">
          <span className="section-label mb-2">Workplace enquiry</span>
          <h3 className="text-2xl sm:text-3xl font-normal tracking-tight text-[#111827]">
            Request the Reset for your team
          </h3>
          <p className="mt-2 text-sm text-[#64748b]">
            Share your workplace details to receive the free Daily Sunya Routine Practice Video or schedule a monthly in-office session.
          </p>

          {submitted && (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
              <div>
                <div className="font-medium">Enquiry prepared for {SITE_META.studioName}</div>
                <p className="mt-0.5 text-xs text-emerald-800">
                  If your email app did not open automatically, please email{' '}
                  <a className="underline font-medium" href={`mailto:${SITE_META.email}`}>
                    {SITE_META.email}
                  </a>{' '}
                  or call {SITE_META.phone}.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="company" className="block text-xs font-medium text-[#1f2937] mb-1.5">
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
                  className="w-full rounded-xl border border-slate-200 bg-gray-50/60 px-4 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 focus:border-[#2b245d] focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="name" className="block text-xs font-medium text-[#1f2937] mb-1.5">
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
                  className="w-full rounded-xl border border-slate-200 bg-gray-50/60 px-4 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 focus:border-[#2b245d] focus:bg-white focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="email" className="block text-xs font-medium text-[#1f2937] mb-1.5">
                  Work Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-slate-200 bg-gray-50/60 px-4 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 focus:border-[#2b245d] focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="teamSize" className="block text-xs font-medium text-[#1f2937] mb-1.5">
                  Team Size
                </label>
                <select
                  id="teamSize"
                  name="teamSize"
                  value={form.teamSize}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-gray-50/60 px-4 py-2.5 text-sm text-[#111827] focus:border-[#2b245d] focus:bg-white focus:outline-none transition-colors"
                >
                  <option>10–25 employees</option>
                  <option>25–100 employees</option>
                  <option>100–500 employees</option>
                  <option>500+ employees</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="program" className="block text-xs font-medium text-[#1f2937] mb-1.5">
                Interested In
              </label>
              <select
                id="program"
                name="program"
                value={form.program}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 bg-gray-50/60 px-4 py-2.5 text-sm text-[#111827] focus:border-[#2b245d] focus:bg-white focus:outline-none transition-colors"
              >
                <option>Free Daily Sunya Routine Practice Video</option>
                <option>Monthly Sunya Corporate Reset (In-Office)</option>
                <option>Free Daily Video + Monthly Corporate Reset</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-medium text-[#1f2937] mb-1.5">
                Notes or Preferred Schedule (Optional)
              </label>
              <textarea
                id="message"
                name="message"
                rows={3}
                value={form.message}
                onChange={handleChange}
                placeholder="City, preferred dates, or workplace wellness goals..."
                className="w-full rounded-xl border border-slate-200 bg-gray-50/60 px-4 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 focus:border-[#2b245d] focus:bg-white focus:outline-none transition-colors resize-none"
              />
            </div>

            <button type="submit" className="blur-btn w-full mt-2">
              Enquire Now
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
