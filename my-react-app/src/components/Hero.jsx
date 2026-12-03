import { useState, useEffect, useRef } from 'react';
import { ArrowRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { TRUST_HIGHLIGHTS } from '../data/corporateData';

export default function Hero() {
  const videoRef = useRef(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [hasVideoError, setHasVideoError] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event) => setPrefersReducedMotion(event.matches);
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  const showVideo = !prefersReducedMotion && !hasVideoError;

  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
        setIsPaused(false);
      } catch {
        setIsPaused(true);
      }
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <>
      <section className="relative bg-white pt-24 pb-8 sm:pt-28 sm:pb-10 lg:min-h-[100dvh] lg:pt-24 lg:pb-10 flex items-center">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-[415px_1fr] xl:grid-cols-[440px_1fr] gap-6 lg:gap-8 xl:gap-10 items-center">
          {/* Left: Crisp black editorial headline & CTAs */}
          <div className="text-left">
            <h1 className="text-[2.15rem] sm:text-5xl xl:text-[3.75rem] font-normal tracking-tight leading-[1.08] text-[#0f1115]">
              Find Stillness.
              <span className="block mt-1 text-[#111827]">Work Clearly.</span>
            </h1>

            <p className="mt-4 sm:mt-5 text-[15px] sm:text-lg leading-relaxed text-[#1f2937] max-w-md">
              Sunya Corporate Reset is a simple, non-religious workplace wellness practice for stress relief, focus, and everyday balance.
            </p>

            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <a
                href="#start-free"
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-[#0f1115] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#15803d] hover:-translate-y-0.5 whitespace-nowrap"
              >
                Start Free Daily Reset
              </a>
              <a
                href="#go-deeper"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#111827]/25 bg-white px-5 py-3.5 text-sm font-medium text-[#111827] transition hover:border-[#15803d] hover:bg-[#F0FDF4] hover:text-[#15803d] hover:-translate-y-0.5 whitespace-nowrap"
              >
                Explore Corporate Reset
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right: Uncropped width, zero-line widescreen frame starting right near the red anchor */}
          <div className="relative w-full">
            <div className="relative aspect-[2.44/1] w-full overflow-hidden rounded-none bg-white">
              {showVideo && (
                <video
                  ref={videoRef}
                  src="/hero-video.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  onCanPlay={() => setIsVideoReady(true)}
                  onPlaying={() => {
                    setIsVideoReady(true);
                    setIsPaused(false);
                  }}
                  onPause={() => setIsPaused(true)}
                  onError={() => setHasVideoError(true)}
                  className={`block h-full w-full object-cover transition-opacity duration-700 ease-out ${
                    isVideoReady ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              )}

              {/* Subtle 6px pure-white top/bottom edge guards eliminate any 1px DPI hairline strip */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1.5 bg-white"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1.5 bg-white"
              />

              {showVideo && isVideoReady && (
                <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 z-20 flex items-center gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                    className="inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-gray-200 bg-white/95 text-[#111827] backdrop-blur-md transition hover:border-[#111827]/30 hover:bg-white hover:scale-105 cursor-pointer"
                  >
                    {isMuted ? (
                      <VolumeX className="h-3.5 w-3.5" />
                    ) : (
                      <Volume2 className="h-3.5 w-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={togglePlayback}
                    aria-label={isPaused ? 'Play video' : 'Pause video'}
                    className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white/95 px-2.5 py-1 sm:px-3.5 sm:py-1.5 text-[11px] sm:text-xs font-medium text-[#111827] backdrop-blur-md transition hover:border-[#111827]/30 hover:bg-white hover:scale-105 cursor-pointer"
                  >
                    {isPaused ? (
                      <>
                        <Play className="h-3 w-3" />
                        <span>Play</span>
                      </>
                    ) : (
                      <>
                        <Pause className="h-3 w-3" />
                        <span>Pause</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-t border-gray-100 py-5 sm:py-7">
        <div className="page-container grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-5 sm:gap-8 text-center">
          {TRUST_HIGHLIGHTS.map((item) => (
            <div key={item.label}>
              <div className="text-[15px] sm:text-xl font-normal tracking-tight text-[#111827]">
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
