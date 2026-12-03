import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

const CONCISE_OUTCOMES = [
  {
    title: 'Zero setup required',
    detail: 'Regular office attire in any conference room or floor.',
  },
  {
    title: 'Immediate calm & focus',
    detail: 'Shift from reactive urgency to clarity in one session.',
  },
  {
    title: 'Sustainable daily habit',
    detail: 'Pairs cleanly with the Free Daily Reset Video.',
  },
];

export default function ExperienceSection({ onNavigate }) {
  const goToEnquire = (e) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate('/enquire');
  };

  return (
    <>
      <section
        id="experience"
        className="scroll-mt-0 bg-white min-h-[100dvh] pt-24 pb-10 sm:pt-28 sm:pb-12 flex items-center"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="section-label mb-1.5">In-office experience</span>
              <h2 className="font-normal leading-[1.1] tracking-[-0.03em] text-[#111827] text-3xl sm:text-4xl">
                Designed for real workdays.
              </h2>
            </div>
            <a href="/enquire" onClick={goToEnquire} className="blur-btn self-start md:self-auto">
              Book an office session
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">
            <div className="lg:col-span-5 flex flex-col gap-3.5 justify-between">
              <div className="rounded-3xl border border-gray-200/80 bg-[#F8FAFC] p-5 sm:p-6">
                <p className="text-sm sm:text-base text-[#374151] leading-relaxed">
                  Monthly in-office resets supporting emotional steadiness, mental clarity, and calmer team communication.
                </p>
              </div>

              {CONCISE_OUTCOMES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-gray-200/80 bg-white px-5 py-4 flex items-start gap-3 transition-colors hover:border-[#15803d]/40"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#15803d] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm sm:text-base font-medium text-[#111827]">{item.title}</h3>
                    <p className="mt-0.5 text-xs sm:text-sm text-[#64748b]">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-7 rounded-3xl overflow-hidden h-[300px] sm:h-[380px] lg:h-[420px] border border-gray-200/70">
              <img
                src="https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=1100&q=85"
                alt="Guided meditation in a peaceful environment"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-14 sm:py-16 bg-[#0f1115] text-white text-center">
        <img
          src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1800&q=85"
          alt="Serene natural horizon"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f1115]/80 via-[#111827]/80 to-[#062e19]/85" />

        <div className="page-container relative z-10 max-w-4xl">
          <h2 className="text-2xl sm:text-4xl font-normal tracking-tight leading-[1.2] text-white">
            A calmer employee communicates better. A clearer mind makes better decisions. A balanced person reacts less and responds more.
          </h2>
          <p className="hero-desc text-emerald-300 mt-5">
            Pause. Observe. Reset. Return to balance.
          </p>
          <div className="mt-7">
            <a href="/enquire" onClick={goToEnquire} className="blur-btn-green">
              Bring Sunya Corporate Reset to your workplace
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
