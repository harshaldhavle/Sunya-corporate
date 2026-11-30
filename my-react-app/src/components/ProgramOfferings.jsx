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
    <section id="start-free" className="section-gap bg-gray-50">
      <div className="page-container">
        <div className="text-center max-w-2xl mx-auto">
          <span className="section-label">Begin with a simple step</span>
          <h2 className="subheading">Start free. Go deeper.</h2>
          <p className="section-body">
            A daily reset to return to balance, awareness, and peace.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12 sm:mt-16">
          <article className="card-apple p-8 sm:p-10 flex flex-col justify-between bg-white border-[#2b245d]/20">
            <div>
              <span className="inline-flex items-center rounded-full bg-[#F4F2FF] px-3.5 py-1 text-xs font-medium uppercase tracking-wider text-[#2b245d]">
                Start free
              </span>
              <h3 className="text-2xl sm:text-3xl font-normal tracking-tight text-[#111827] mt-5">
                Daily Sunya Routine Practice Video
              </h3>
              <p className="mt-2 text-sm sm:text-base font-medium text-[#2b245d]">
                A daily reset to return to balance, awareness, and peace.
              </p>
              <hr className="my-6 border-slate-200" />
              <p className="card-body text-[#64748b]">
                A short animated guided practice video your team can play in the office or share internally.
              </p>

              <h4 className="mt-6 mb-3 text-xs font-semibold uppercase tracking-wider text-[#2b245d]">
                Ideal for
              </h4>
              <ul className="space-y-3">
                {DAILY_VIDEO_IDEAL_FOR.map((item) => {
                  const IconComponent = ICONS[item.icon] || Sparkles;
                  return (
                    <li key={item.label} className="flex items-center gap-3 text-sm text-[#1f2937]">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F4F2FF] text-[#2b245d]">
                        <IconComponent className="h-4 w-4" />
                      </span>
                      <span>{item.label}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100">
              <p className="text-sm font-medium text-[#111827] mb-5">
                Simple. Guided. Repeatable. Free.
              </p>
              <a href="#contact" className="blur-btn w-full sm:w-auto">
                Get in touch to begin
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </article>

          <article
            id="go-deeper"
            className="card-apple p-8 sm:p-10 flex flex-col justify-between bg-[#F8F7FC] border-slate-200"
          >
            <div>
              <span className="inline-flex items-center rounded-full bg-white border border-slate-200 px-3.5 py-1 text-xs font-medium uppercase tracking-wider text-[#2b245d]">
                Go deeper
              </span>
              <h3 className="text-2xl sm:text-3xl font-normal tracking-tight text-[#111827] mt-5">
                Monthly Sunya Corporate Reset
              </h3>
              <p className="mt-2 text-sm sm:text-base font-medium text-[#2b245d]">
                A guided wellness experience for stress relief, clarity, and workplace balance.
              </p>
              <hr className="my-6 border-slate-200" />
              <p className="card-body text-[#64748b]">
                A monthly in-office session for employees and teams.
              </p>

              <h4 className="mt-6 mb-3 text-xs font-semibold uppercase tracking-wider text-[#2b245d]">
                Includes
              </h4>
              <ul className="space-y-3">
                {MONTHLY_SESSION_INCLUDES.map((item) => {
                  const IconComponent = ICONS[item.icon] || Activity;
                  return (
                    <li key={item.label} className="flex items-center gap-3 text-sm text-[#1f2937]">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white border border-slate-200/80 text-[#2b245d]">
                        <IconComponent className="h-4 w-4" />
                      </span>
                      <span>{item.label}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200/80">
              <p className="text-sm font-medium text-[#111827] mb-5">
                Designed to support calmness, focus, discipline, and awareness.
              </p>
              <a href="#contact" className="blur-btn-outline w-full sm:w-auto">
                Enquire about a session
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
