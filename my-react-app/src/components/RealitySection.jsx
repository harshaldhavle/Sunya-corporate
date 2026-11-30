import {
  Clock,
  PhoneCall,
  Monitor,
  Gauge,
  ListTodo,
  Sparkles,
  HeartHandshake,
  Moon,
  Target,
} from 'lucide-react';
import { STRESS_FACTORS } from '../data/corporateData';

const ICON_MAP = {
  Clock,
  PhoneCall,
  Monitor,
  Gauge,
  ListTodo,
  Sparkles,
  HeartHandshake,
  Moon,
  Target,
};

export default function RealitySection() {
  return (
    <section id="reality" className="section-gap bg-white">
      <div className="page-container grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="rounded-2xl overflow-hidden h-[380px] sm:h-[480px] lg:h-[520px] border border-slate-200/80 shadow-xs">
          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=85"
            alt="Corporate professionals in a busy workplace"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>

        <div>
          <span className="section-label">The workplace reality</span>
          <h2 className="subheading">
            The workday ends.
            <br />
            Does the stress?
          </h2>
          <p className="section-body">
            Employees may leave the office... but stress often leaves with them.
          </p>

          <blockquote className="my-7 rounded-2xl bg-[#F8F7FC] border-l-4 border-[#2b245d] px-6 py-5 text-xl sm:text-2xl font-normal tracking-tight text-[#111827] leading-snug">
            The body reaches home,
            <br />
            but the mind stays at work.
          </blockquote>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-7">
            {STRESS_FACTORS.map((item) => {
              const IconComponent = ICON_MAP[item.icon] || Clock;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-gray-50/70 px-3.5 py-2.5 text-sm text-[#1f2937]"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F4F2FF] text-[#2b245d]">
                    <IconComponent className="h-4 w-4" />
                  </span>
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>

          <p className="text-base sm:text-lg font-medium text-[#2b245d]">
            Stress should not become workplace culture.
          </p>
        </div>
      </div>
    </section>
  );
}
