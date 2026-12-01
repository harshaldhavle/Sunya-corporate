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

export default function ProgramOfferings() {
  return (
    <section id="start-free" className="section-gap scroll-mt-20 bg-[#FBFBFD]">
      <div className="page-container">
        <div className="text-center max-w-2xl mx-auto">
          <span className="section-label">Two ways to begin</span>
          <h2 className="subheading">Start free. Go deeper.</h2>
          <p className="section-body">
            Begin with a daily guided video for your teams, then deepen the practice with a monthly in-office session.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-14 items-stretch">
          <article className="card-apple p-8 sm:p-10 flex flex-col justify-between bg-white border-[#2b245d]/15">
            <div>
              <span className="inline-flex items-center rounded-full bg-[#F4F2FF] px-3.5 py-1 text-xs font-medium uppercase tracking-wider text-[#2b245d]">
                Start free
              </span>
              <h3 className="text-2xl sm:text-3xl font-normal tracking-tight text-[#111827] mt-5">
                Daily Sunya Routine Practice Video
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-[#64748b] leading-relaxed">
                A short animated guided practice video your team can play in the office or share internally.
              </p>

              <div className="mt-8 pt-6 border-t border-gray-100">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#2b245d] mb-4">
                  Ideal for
                </h4>
                <ul className="space-y-3">
                  {DAILY_VIDEO_IDEAL_FOR.map((item) => {
                    const IconComponent = ICONS[item.icon] || Sparkles;
                    return (
                      <li key={item.label} className="flex items-center gap-3 text-sm text-[#374151]">
                        <IconComponent className="h-4 w-4 shrink-0 text-[#2b245d]" />
                        <span>{item.label}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-sm font-medium text-[#111827]">
                Simple. Guided. Free.
              </span>
              <a href="#contact" className="blur-btn">
                Get started
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </article>

          <article
            id="go-deeper"
            className="card-apple p-8 sm:p-10 flex flex-col justify-between bg-[#F8F7FC] border-gray-200 scroll-mt-20"
          >
            <div>
              <span className="inline-flex items-center rounded-full bg-white border border-gray-200 px-3.5 py-1 text-xs font-medium uppercase tracking-wider text-[#2b245d]">
                Go deeper
              </span>
              <h3 className="text-2xl sm:text-3xl font-normal tracking-tight text-[#111827] mt-5">
                Monthly Sunya Corporate Reset
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-[#64748b] leading-relaxed">
                A guided monthly in-office wellness experience for stress relief, clarity, and workplace balance.
              </p>

              <div className="mt-8 pt-6 border-t border-gray-200/80">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#2b245d] mb-4">
                  Includes
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {MONTHLY_SESSION_INCLUDES.map((item) => {
                    const IconComponent = ICONS[item.icon] || Activity;
                    return (
                      <li key={item.label} className="flex items-center gap-2.5 text-sm text-[#374151]">
                        <IconComponent className="h-4 w-4 shrink-0 text-[#2b245d]" />
                        <span>{item.label}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-sm font-medium text-[#111827]">
                Calmness, focus &amp; discipline.
              </span>
              <a href="#contact" className="blur-btn-outline">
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
