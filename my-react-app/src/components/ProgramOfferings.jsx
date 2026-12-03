import {
  Sun,
  Coffee,
  Users,
  Sunset,
  Sparkles,
  Activity,
  Hand,
  ArrowUpCircle,
  PersonStanding,
  Armchair,
  Wind,
  RotateCcw,
  ArrowUpRight,
} from 'lucide-react';
import {
  DAILY_VIDEO_IDEAL_FOR,
  MONTHLY_SESSION_INCLUDES,
} from '../data/corporateData';

const ICONS = {
  Sun,
  Coffee,
  Users,
  Sunset,
  Sparkles,
  Activity,
  Hand,
  ArrowUpCircle,
  PersonStanding,
  Armchair,
  Wind,
  RotateCcw,
};

export default function ProgramOfferings({ onNavigate }) {
  const goToEnquire = (e) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate('/enquire');
  };
  return (
    <section id="start-free" className="section-gap scroll-mt-24 bg-[#F8FAFC]">
      <div className="page-container">
        <div className="text-center max-w-2xl mx-auto">
          <span className="section-label">Two ways to begin</span>
          <h2 className="subheading">Start free. Go deeper.</h2>
          <p className="section-body">
            Begin with a daily guided video for your teams, then deepen the practice with a monthly in-office session.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-8 mt-8 sm:mt-10 items-stretch">
          {/* Card 1: Pure White + Forest Green */}
          <article className="card-apple p-5 sm:p-8 flex flex-col justify-between bg-white border-gray-200 hover:border-[#15803d]/40">
            <div>
              <span className="inline-flex items-center rounded-full bg-[#F0FDF4] border border-emerald-200 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#15803d]">
                Start free
              </span>
              <h3 className="text-2xl sm:text-3xl font-normal tracking-tight text-[#111827] mt-4">
                Daily Sunya Routine Practice Video
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#64748b] leading-relaxed">
                A short animated guided practice video your team can play in the office or share internally.
              </p>

              <div className="mt-6 pt-5 border-t border-gray-100">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#15803d] mb-3.5">
                  Ideal for
                </h4>
                <ul className="space-y-2.5">
                  {DAILY_VIDEO_IDEAL_FOR.map((item) => {
                    const IconComponent = ICONS[item.icon] || Sparkles;
                    return (
                      <li key={item.label} className="flex items-center gap-3 text-sm text-[#374151]">
                        <IconComponent className="h-4 w-4 shrink-0 text-[#15803d]" />
                        <span>{item.label}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-sm font-medium text-[#111827]">
                Simple. Guided. Free.
              </span>
              <a href="/enquire" onClick={goToEnquire} className="blur-btn-green w-full sm:w-auto text-center">
                Get started
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </article>

          {/* Card 2: Matte Black + White + Green accents */}
          <article
            id="go-deeper"
            className="rounded-[1.25rem] border border-[#1f2937] bg-[#111827] text-white p-5 sm:p-8 flex flex-col justify-between scroll-mt-24 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div>
              <span className="inline-flex items-center rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Go deeper
              </span>
              <h3 className="text-2xl sm:text-3xl font-normal tracking-tight text-white mt-4">
                Monthly Sunya Corporate Reset
              </h3>
              <p className="mt-2 text-sm sm:text-base text-white/70 leading-relaxed">
                A guided monthly in-office wellness experience for stress relief, clarity, and workplace balance.
              </p>

              <div className="mt-6 pt-5 border-t border-white/10">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-3.5">
                  Includes
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {MONTHLY_SESSION_INCLUDES.map((item) => {
                    const IconComponent = ICONS[item.icon] || Activity;
                    return (
                      <li key={item.label} className="flex items-center gap-2.5 text-sm text-white/85">
                        <IconComponent className="h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{item.label}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-sm font-medium text-white">
                Calmness, focus &amp; discipline.
              </span>
              <a
                href="/enquire"
                onClick={goToEnquire}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-[#111827] hover:bg-emerald-50 transition"
              >
                Enquire session
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
