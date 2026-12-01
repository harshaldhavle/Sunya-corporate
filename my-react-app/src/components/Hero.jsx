import { ArrowRight } from 'lucide-react';
import { TRUST_HIGHLIGHTS } from '../data/corporateData';

export default function Hero() {
  return (
    <>
      <section className="relative w-full min-h-[76vh] sm:min-h-[640px] flex items-center overflow-hidden bg-[#1a153a]">
        <img
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2000&q=85"
          alt="Calm modern office environment"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2B245D]/65 via-[#1a153a]/60 to-[#14102e]/85" />

        <div className="page-container relative z-10 py-24 sm:py-32 text-center flex flex-col items-center">
          <h1 className="heading text-white max-w-4xl">
            Pause. Observe. Reset.
          </h1>

          <p className="hero-desc text-white/90 max-w-2xl mx-auto mt-6">
            Sunya Corporate Reset — a simple workplace wellness experience for stress relief, clarity, and balance.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <a href="#start-free" className="blur-btn w-full sm:w-auto">
              Start Free Daily Reset
            </a>
            <a href="#go-deeper" className="blur-btn-dark w-full sm:w-auto">
              Explore Corporate Reset
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-gray-100 py-10 sm:py-12">
        <div className="page-container grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {TRUST_HIGHLIGHTS.map((item) => (
            <div key={item.label}>
              <div className="text-lg sm:text-xl font-normal tracking-tight text-[#111827]">
                {item.value}
              </div>
              <div className="section-label mt-1.5 mb-0 text-[11px]">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
