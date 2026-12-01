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
      <section id="approach" className="section-gap scroll-mt-20 bg-[#F8F7FC]">
        <div className="page-container">
          <div className="max-w-2xl mx-auto text-center">
            <span className="section-label">A simple reset</span>
            <h2 className="subheading">
              Make space to pause.
              <br />
              Return to balance.
            </h2>
            <p className="section-body">
              Sunya helps employees step out of mental overload and return with clarity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mt-14">
            {RESET_PILLARS.map((pillar) => (
              <article key={pillar.step} className="card-apple p-8 sm:p-9">
                <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#2b245d]">
                  {pillar.step}
                </span>
                <h3 className="card-title mt-3">{pillar.title}</h3>
                <p className="card-body text-[#64748b] mt-3">{pillar.description}</p>
              </article>
            ))}
          </div>

          <p className="mt-12 text-center text-sm sm:text-base font-medium text-[#2b245d]">
            No chanting. No rituals. No belief system. No complicated setup.
          </p>
        </div>
      </section>

      <section id="method" className="section-gap scroll-mt-20 bg-white">
        <div className="page-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 rounded-2xl overflow-hidden h-[360px] sm:h-[460px]">
            <img
              src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1100&q=85"
              alt="Calm meditation and breath awareness practice"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="lg:col-span-7">
            <span className="section-label">The practice flow</span>
            <h2 className="subheading">
              A simple practice.
              <br />
              A clearer moment.
            </h2>
            <p className="section-body">
              Five effortless steps anyone at work can follow in minutes:
            </p>

            <div className="mt-8 divide-y divide-gray-100 border-t border-b border-gray-100">
              {METHOD_STEPS.map((step, index) => {
                const IconComponent = METHOD_ICONS[step.icon] || CircleDot;
                return (
                  <div
                    key={step.title}
                    className="flex items-center justify-between gap-4 py-4"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-medium text-[#2b245d]/60 w-5">
                        0{index + 1}
                      </span>
                      <IconComponent className="h-4 w-4 shrink-0 text-[#2b245d]" />
                      <div>
                        <div className="text-[15px] font-medium text-[#111827]">
                          {step.title}
                        </div>
                        <div className="text-xs sm:text-sm text-[#64748b]">
                          {step.detail}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
