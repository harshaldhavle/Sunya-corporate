import { useState, useEffect } from 'react';
import {
  Activity,
  Wind,
  RotateCcw,
  Pause,
  CircleDot,
  Play,
  CheckCircle2,
} from 'lucide-react';
import { RESET_PILLARS, METHOD_STEPS } from '../data/corporateData';

const METHOD_ICONS = {
  Activity,
  Wind,
  RotateCcw,
  Pause,
  CircleDot,
};

export default function ResetApproach() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [count, setCount] = useState(10);
  const [completedReset, setCompletedReset] = useState(false);

  useEffect(() => {
    if (!timerRunning) return undefined;
    const id = setInterval(() => {
      setCount((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          setCompletedReset(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const startPause = () => {
    setCompletedReset(false);
    setCount(10);
    setTimerRunning(true);
  };

  const stopPause = () => {
    setTimerRunning(false);
  };

  const breathCue =
    count === 0
      ? 'Returned to Zero — Notice the quiet.'
      : count % 4 >= 2
        ? 'Breathe in slowly... observe the breath.'
        : 'Exhale gently... count down with ease.';

  return (
    <>
      <section
        id="approach"
        className="scroll-mt-16 lg:scroll-mt-0 bg-[#F8FAFC] pt-14 pb-12 sm:pt-20 sm:pb-14 lg:min-h-[100dvh] lg:pt-28 lg:pb-12 flex items-center"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8">
          {/* Compact Top Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 sm:gap-4">
            <div>
              <span className="section-label mb-1.5">A simple reset</span>
              <h2 className="font-normal leading-[1.12] tracking-[-0.03em] text-[#111827] text-[1.75rem] sm:text-4xl">
                Make space to pause. Return to balance.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#64748b]">
              <span>Clarity in minutes.</span>
              <span className="inline-flex items-center rounded-full border border-gray-200 bg-white px-3 py-1 text-[11px] sm:text-xs font-medium text-[#111827]">
                No chanting · No rituals · Non-religious
              </span>
            </div>
          </div>

          {/* 4-Tile Bento Grid */}
          <div className="mt-5 sm:mt-6 grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4 lg:gap-5 items-stretch">
            {/* Tile 1: Wide Visual Showcase Bento */}
            <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl border border-emerald-200/80 bg-white p-2.5 sm:p-4 flex items-center justify-center">
              <img
                src="/corporate-reality-reset.jpg"
                alt="Meet Corporate Reality — An Initiative by Sunyatee International Foundation"
                loading="lazy"
                className="w-full h-auto max-h-[390px] rounded-xl sm:rounded-2xl object-contain"
              />
            </div>

            {/* Right Column Bento Stack (1 Wide + 2 Half Tiles) */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              {/* Tile 2: White Card */}
              <article className="sm:col-span-2 rounded-2xl sm:rounded-3xl border border-gray-200/90 bg-white p-5 sm:p-6 flex flex-col justify-between transition-all hover:border-[#15803d]/45">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#15803d]">
                    {RESET_PILLARS[0].step}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F0FDF4] text-[#15803d]">
                    <Activity className="h-4 w-4" />
                  </span>
                </div>
                <div className="mt-4">
                  <h3 className="text-lg font-medium tracking-tight text-[#111827]">
                    {RESET_PILLARS[0].title}
                  </h3>
                  <p className="mt-1 text-sm text-[#64748b] leading-relaxed">
                    Release physical stiffness right at your desk.
                  </p>
                </div>
              </article>

              {/* Tile 3: Soft Green Card */}
              <article className="rounded-3xl border border-emerald-200/80 bg-[#F0FDF4] p-5 sm:p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#15803d]">
                    {RESET_PILLARS[1].step}
                  </span>
                  <Wind className="h-4 w-4 text-[#15803d]" />
                </div>
                <div className="mt-4">
                  <h3 className="text-base sm:text-lg font-medium tracking-tight text-[#111827]">
                    Breath observation
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#374151] leading-relaxed">
                    Shift attention smoothly away from screens.
                  </p>
                </div>
              </article>

              {/* Tile 4: Matte Black Accent Card */}
              <article className="rounded-3xl border border-[#1f2937] bg-[#111827] text-white p-5 sm:p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-emerald-400">
                    {RESET_PILLARS[2].step}
                  </span>
                  <RotateCcw className="h-4 w-4 text-emerald-400" />
                </div>
                <div className="mt-4">
                  <h3 className="text-base sm:text-lg font-medium tracking-tight text-white">
                    {RESET_PILLARS[2].title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-white/75 leading-relaxed">
                    Gentle reverse counting until the mind settles.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section id="method" className="section-gap scroll-mt-20 bg-white">
        <div className="page-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Interactive 5-Step Flow */}
          <div className="lg:col-span-6">
            <span className="section-label">The practice flow</span>
            <h2 className="subheading">
              A simple practice.
              <br />
              A clearer moment.
            </h2>
            <p className="section-body">
              Five effortless steps anyone at work can follow right at their desk:
            </p>

            <div className="mt-6 space-y-2">
              {METHOD_STEPS.map((step, index) => {
                const IconComponent = METHOD_ICONS[step.icon] || CircleDot;
                const isSelected = activeStepIdx === index;
                return (
                  <button
                    key={step.title}
                    type="button"
                    onClick={() => setActiveStepIdx(index)}
                    className={`w-full flex items-center gap-4 rounded-2xl border px-4 py-3.5 text-left transition-all cursor-pointer ${isSelected
                        ? 'border-[#15803d]/30 bg-[#F0FDF4]'
                        : 'border-gray-100 bg-white hover:border-gray-200 hover:bg-gray-50/70'
                      }`}
                  >
                    <span
                      className={`text-xs font-semibold w-5 ${isSelected ? 'text-[#15803d]' : 'text-gray-400'
                        }`}
                    >
                      0{index + 1}
                    </span>
                    <IconComponent
                      className={`h-4 w-4 shrink-0 ${isSelected ? 'text-[#15803d]' : 'text-[#111827]'
                        }`}
                    />
                    <div>
                      <div className="text-[15px] font-medium text-[#111827]">
                        {step.title}
                      </div>
                      <div className="text-xs sm:text-sm text-[#64748b]">
                        {step.detail}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Interactive Live 10-Second Sunya Reverse-Count Experience */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-gray-200 bg-[#111827] p-5 sm:p-8 text-white">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-400">
                  Interactive Experience
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] text-white/80">
                  10 → 0 Reset
                </span>
              </div>

              <h3 className="mt-3 text-2xl sm:text-3xl font-normal tracking-tight text-white">
                Try a 10-second pause right now
              </h3>
              <p className="mt-2 text-sm text-white/75 leading-relaxed">
                Experience Sunya&apos;s reverse-counting stillness before returning to your work.
              </p>

              <div className="my-6 flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 py-7 px-5 text-center">
                <div
                  className={`flex h-28 w-28 items-center justify-center rounded-full border-2 transition-all duration-700 ${timerRunning
                      ? 'border-emerald-400 bg-emerald-500/15 scale-105'
                      : completedReset
                        ? 'border-emerald-400 bg-emerald-500/20'
                        : 'border-white/25 bg-white/5'
                    }`}
                >
                  <span className="text-4xl font-normal tracking-tight text-white">
                    {count}
                  </span>
                </div>

                <p className="mt-5 text-sm font-medium text-emerald-300">
                  {timerRunning || completedReset ? breathCue : 'Press start, relax your shoulders, and breathe naturally.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {timerRunning ? (
                  <button
                    type="button"
                    onClick={stopPause}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-medium text-white hover:bg-white/20 transition cursor-pointer"
                  >
                    <Pause className="h-4 w-4" />
                    Pause
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={startPause}
                    className="blur-btn-green flex-1"
                  >
                    {completedReset ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        Practice Again
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" />
                        Start 10-Second Reset
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
