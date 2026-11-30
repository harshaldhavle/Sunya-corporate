import {
  Activity,
  Hand,
  ArrowUpCircle,
  PersonStanding,
  Armchair,
  Wind,
  RotateCcw,
  ArrowUpRight,
} from 'lucide-react';
import { MONTHLY_SESSION_INCLUDES } from '../data/corporateData';

const ICONS = {
  Activity,
  Hand,
  ArrowUpCircle,
  PersonStanding,
  Armchair,
  Wind,
  RotateCcw,
};

export default function ExperienceSection() {
  return (
    <>
      <section id="experience" className="section-gap bg-white">
        <div className="page-container grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <span className="section-label">Go deeper</span>
            <h2 className="subheading">Monthly Sunya Corporate Reset</h2>
            <p className="section-body">
              A guided wellness experience for stress relief, clarity, and workplace balance.
            </p>
            <p className="mt-2 text-sm sm:text-base text-[#1f2937]">
              A monthly in-office session for employees and teams.
            </p>

            <h3 className="mt-8 mb-4 text-sm font-semibold uppercase tracking-wider text-[#2b245d]">
              Includes
            </h3>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {MONTHLY_SESSION_INCLUDES.map((item) => {
                const IconComponent = ICONS[item.icon] || Activity;
                return (
                  <li
                    key={item.label}
                    className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-[#F8F7FC]/70 px-3.5 py-2.5 text-sm text-[#1f2937]"
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#2b245d] shadow-2xs">
                      <IconComponent className="h-3.5 w-3.5" />
                    </span>
                    <span>{item.label}</span>
                  </li>
                );
              })}
            </ul>

            <p className="mt-7 text-sm sm:text-base font-medium text-[#111827]">
              Designed to support calmness, focus, discipline, and awareness.
            </p>

            <div className="mt-6">
              <a href="#contact" className="blur-btn">
                Enquire about a session
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden h-[380px] sm:h-[520px] border border-slate-200/80 shadow-xs">
            <img
              src="https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=1100&q=85"
              alt="Guided meditation in a peaceful environment"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-20 sm:py-28 bg-[#1a153a] text-white text-center">
        <img
          src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1800&q=85"
          alt="Serene natural horizon"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2B245D]/80 to-[#1a153a]/90" />

        <div className="page-container relative z-10 max-w-4xl">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-normal tracking-tight leading-tight text-white">
            A calmer employee communicates better. A clearer mind makes better decisions. A balanced person reacts less and responds more.
          </h2>
          <p className="hero-desc text-white/85 mt-6">
            Pause. Observe. Reset. Return to balance.
          </p>
          <div className="mt-8">
            <a href="#contact" className="blur-btn-dark">
              Bring Sunya Corporate Reset to your workplace
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
