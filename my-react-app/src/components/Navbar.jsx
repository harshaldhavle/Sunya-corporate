import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '../data/corporateData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#top');

  useEffect(() => {
    const onScroll = () => {
      const sections = NAV_LINKS.map((l) => l.href.slice(1));
      let current = '#top';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) current = `#${id}`;
        }
      }
      setActiveHash(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 left-0 right-0 z-[100] border-b border-gray-200/60 bg-white/90 backdrop-blur-md shadow-xs transition-all font-sans">
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3 group shrink-0" aria-label={SITE_META.foundationName}>
          <img
            src="/sif-logo.webp"
            alt="SIFworld Logo"
            className="h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="text-[15px] font-semibold tracking-tight text-[#111827]">
              Sunya Corporate
            </span>
            <span className="text-[11px] uppercase tracking-[0.14em] text-[#2b245d]">
              {SITE_META.domain}
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center justify-center space-x-1 text-[14px] font-medium">
          {NAV_LINKS.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 rounded-full transition-colors ${
                  isActive
                    ? 'bg-[#F4F2FF] text-[#2b245d]'
                    : 'text-[#1f2937] hover:bg-[#F4F2FF] hover:text-[#2b245d]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#2b245d] px-5 py-2 text-sm font-medium text-white shadow-sm transition-all hover:bg-[#3d3578] hover:-translate-y-0.5"
          >
            Enquire Now
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center rounded-full p-2 text-[#111827] hover:bg-[#F4F2FF] hover:text-[#2b245d] transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-200/70 bg-white/95 backdrop-blur-md px-4 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-xl px-4 py-2.5 text-sm font-medium text-[#1f2937] hover:bg-[#F4F2FF] hover:text-[#2b245d] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="blur-btn w-full text-center"
            >
              Enquire Now
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
