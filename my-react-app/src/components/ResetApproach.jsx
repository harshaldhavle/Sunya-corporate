import { Activity, Wind, RotateCcw, Pause, CircleDot } from 'lucide-react';
import { RESET_PILLARS, METHOD_STEPS } from '../data/corporateData';

const METHOD_ICONS = {
  Activity,
  Wind,
  RotateCcw,
  Pause,
  CircleDot,
};

export default function ResetApproach() {
  return (
    <>
      <section id="approach" className="section-gap bg-[#F8F7FC] text-center">
        <div className="page-container">
          <div className="max-w-2xl mx-auto">
            <span className="section-label">A simple reset</span>
            <h2 className="subheading">
              Make space to pause.
              <br />
              Return to balance.
            </h2>
            <p className="section-body">
              Sunya helps employees pause, observe, and return to balance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mt-12 sm:mt-16 text-left">
            {RESET_PILLARS.map((pillar) => (
              <article key={pillar.step} className="card-apple p-8">
                <span className="text-xs font-medium tracking-[0.14em] uppercase text-[#2b245d]">
                  {pillar.step}
                </span>
                <h3 className="card-title mt-3">{pillar.title}</h3>
                <div className="h-[2px] w-10 bg-[#2b245d]/25 my-4 rounded-full" />
                <p className="card-body text-[#64748b]">{pillar.description}</p>
              </article>
            ))}
          </div>

          <p className="mt-10 text-sm sm:text-base font-medium text-[#2b245d]">
            No chanting. No rituals. No belief system. No complicated setup.
          </p>
        </div>
      </section>

      <section id="method" className="section-gap bg-white">
        <div className="page-container grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="rounded-2xl overflow-hidden h-[380px] sm:h-[490px] border border-slate-200/80 shadow-xs">
            <img
              src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1100&q=85"
              alt="Calm meditation and breath awareness practice"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <span className="section-label">The simple reset</span>
            <h2 className="subheading">
              A simple practice.
              <br />
              A clearer moment.
            </h2>
            <p className="section-body">
              A simple, inclusive, non-religious practice based on:
            </p>

            <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              {METHOD_STEPS.map((step) => {
                const IconComponent = METHOD_ICONS[step.icon] || CircleDot;
                return (
                  <div
                    key={step.title}
                    className="flex items-center gap-4 py-4 transition-colors hover:bg-[#F8F7FC]/70 px-2 rounded-lg"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4F2FF] text-[#2b245d]">
                      <IconComponent className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-[15px] font-medium text-[#111827]">
                        {step.title}
                      </div>
                      <div className="text-xs sm:text-sm text-[#64748b]">
                        {step.detail}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-6 text-sm sm:text-base font-medium text-[#111827]">
              No chanting. No rituals.
              <span className="block text-[#2b245d]">
                No belief system. No complicated setup.
              </span>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
