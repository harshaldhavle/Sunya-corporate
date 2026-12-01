import { ArrowUpRight } from 'lucide-react';
import { SESSION_OUTCOMES } from '../data/corporateData';

export default function ExperienceSection() {
  return (
    <>
      <section id="experience" className="section-gap scroll-mt-20 bg-white">
        <div className="page-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <span className="section-label">In-office experience</span>
            <h2 className="subheading">
              Designed for real workdays.
            </h2>
            <p className="section-body">
              Each monthly session brings teams together for a calm, structured reset—supporting emotional steadiness, mental clarity, and better communication at work.
            </p>

            <div className="mt-8 space-y-6 border-t border-gray-100 pt-7">
              {SESSION_OUTCOMES.map((item) => (
                <div key={item.title}>
                  <h3 className="text-base font-medium text-[#111827]">{item.title}</h3>
                  <p className="mt-1 text-sm text-[#64748b] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a href="#contact" className="blur-btn">
                Book an office session
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl overflow-hidden h-[380px] sm:h-[500px]">
            <img
              src="https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=1100&q=85"
              alt="Guided meditation in a peaceful environment"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-24 sm:py-32 bg-[#1a153a] text-white text-center">
        <img
          src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1800&q=85"
          alt="Serene natural horizon"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2B245D]/80 to-[#1a153a]/92" />

        <div className="page-container relative z-10 max-w-4xl">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-normal tracking-tight leading-[1.18] text-white">
            A calmer employee communicates better. A clearer mind makes better decisions. A balanced person reacts less and responds more.
          </h2>
          <p className="hero-desc text-white/80 mt-6">
            Pause. Observe. Reset. Return to balance.
          </p>
          <div className="mt-9">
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
