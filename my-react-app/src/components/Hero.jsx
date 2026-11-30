import { ArrowRight, PlayCircle } from 'lucide-react';
import { TRUST_HIGHLIGHTS } from '../data/corporateData';

export default function Hero() {
  return (
    <>
      <section className="relative w-full min-h-[78vh] sm:min-h-[660px] flex items-center overflow-hidden bg-[#1a153a]">
        <img
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2000&q=85"
          alt="Modern calm corporate workplace"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2B245D]/70 via-[#1a153a]/65 to-[#110d29]/85" />

        <div className="page-container relative z-10 py-20 sm:py-28 text-center flex flex-col items-center">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-white/90">
            A Workplace Wellness Experience · SIFworld
          </span>

          <h1 className="heading text-white mt-6 max-w-4xl">
            Sunya Corporate Reset.
          </h1>

          <p className="hero-desc text-white/90 max-w-2xl mx-auto mt-5">
            A workplace wellness experience for stress relief, clarity, and balance.
            <span className="block mt-2 text-white font-medium">
              Pause. Observe. Reset. Return to balance.
            </span>
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <a href="#start-free" className="blur-btn w-full sm:w-auto">
              <PlayCircle className="h-4 w-4" />
              Start with a Free Daily Reset
            </a>
            <a href="#go-deeper" className="blur-btn-dark w-full sm:w-auto">
              Explore the Corporate Reset
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <p className="mt-8 max-w-xl text-xs sm:text-sm text-white/75 leading-relaxed">
            A simple workplace wellness practice to help employees reset the mind and return to work with calmness, clarity, and awareness.
          </p>
        </div>
      </section>

      <section className="bg-white border-y border-gray-100 py-10 sm:py-12">
        <div className="page-container grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
          {TRUST_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="px-2">
              <div className="text-lg sm:text-2xl font-normal tracking-tight text-[#111827]">
                {item.value}
              </div>
              <div className="section-label mt-1.5 mb-0 text-[11px] sm:text-xs">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
