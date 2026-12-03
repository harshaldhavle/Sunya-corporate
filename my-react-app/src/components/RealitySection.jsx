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

const REALITY_BG_URL =
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2000&q=85';

export default function RealitySection() {
  return (
    <section
      id="reality"
      className="relative overflow-hidden scroll-mt-16 lg:scroll-mt-0 bg-[#0f1115] pt-14 pb-12 sm:pt-20 sm:pb-14 lg:min-h-[100dvh] lg:pt-28 lg:pb-12 flex items-center"
    >
      {/* Misty mountain atmospheric background */}
      <img
        src={REALITY_BG_URL}
        alt="Calm misty mountain horizon"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center scale-105"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0f1115]/88 via-[#181b20]/76 to-[#062e19]/84"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0a0c0f]/45 to-transparent"
      />

      <div className="page-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
        {/* Left: Clean Corporate Reality visual card */}
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-2xl border border-white/25 bg-white/95 backdrop-blur-md p-2 sm:p-3">
            <img
              src="/corporate-reality-stress.jpg"
              alt="Meet Corporate Reality"
              className="w-full h-auto rounded-xl object-contain"
            />
          </div>
        </div>

        {/* Right: Calm editorial overview of daily workplace pressure */}
        <div className="lg:col-span-6">
          <span className="block mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-red-400">
            The workplace reality
          </span>
          <h2 className="font-normal leading-[1.12] tracking-[-0.03em] text-white text-[1.75rem] sm:text-[2.5rem] md:text-[3.125rem]">
            The workday ends.
            <br />
            Does the stress?
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-[1.0625rem] leading-[1.7] text-white/80">
            Employees may leave the office, yet mental pressure often follows them home.
          </p>

          <blockquote className="my-4 sm:my-5 border-l-2 border-red-500 pl-4 text-base sm:text-xl font-normal tracking-tight text-white leading-snug">
            The body reaches home,
            <br />
            but the mind stays at work.
          </blockquote>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
            {STRESS_FACTORS.map((item) => {
              const IconComponent = ICON_MAP[item.icon] || Clock;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm px-2.5 py-2 sm:px-3 sm:py-2.5 text-left text-xs sm:text-sm text-white/90"
                >
                  <IconComponent className="h-3.5 w-3.5 shrink-0 text-red-400" />
                  <span className="truncate">{item.label}</span>
                </div>
              );
            })}
          </div>

          <p className="mt-4 sm:mt-5 text-sm font-medium text-red-300">
            Stress should not become workplace culture.
          </p>
        </div>
      </div>
    </section>
  );
}
