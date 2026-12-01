import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '../data/corporateData';

export default function Navbar({ currentPath = '/', onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('');

  useEffect(() => {
    if (currentPath !== '/') {
      return;
    }
    const onScroll = () => {
      const sections = NAV_LINKS.map((l) => l.href.slice(1));
      let current = '';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) current = `#${id}`;
        }
      }
      setActiveHash(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentPath]);

  const handleSectionLink = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    if (currentPath !== '/') {
      onNavigate('/', href);
      return;
    }
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 left-0 right-0 z-[100] border-b border-gray-200/60 bg-white/85 backdrop-blur-xl transition-all font-sans">
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-5 sm:px-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onNavigate('/');
          }}
          className="flex items-center gap-3 group shrink-0"
          aria-label={SITE_META.foundationName}
        >
          <img
            src="/sif-logo.webp"
            alt="SIFworld Logo"
            className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <span className="hidden sm:inline-block h-5 w-px bg-gray-200" />
          <span className="hidden sm:inline-block text-sm font-medium tracking-tight text-[#111827]">
            Corporate Reset
          </span>
        </a>

        <nav className="hidden lg:flex items-center justify-center gap-1 text-[14px] font-medium">
          {NAV_LINKS.map((link) => {
            const isActive = currentPath === '/' && activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleSectionLink(e, link.href)}
                className={`px-4 py-2 rounded-full transition-colors ${
                  isActive
                    ? 'bg-[#F4F2FF] text-[#2b245d]'
                    : 'text-[#4b5563] hover:bg-[#F4F2FF] hover:text-[#2b245d]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="/google-auth"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onNavigate('/google-auth');
            }}
            className={`hidden sm:inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              currentPath === '/google-auth'
                ? 'bg-[#F4F2FF] text-[#2b245d]'
                : 'text-[#4b5563] hover:bg-[#F4F2FF] hover:text-[#2b245d]'
            }`}
          >
            Sign In
          </a>

          <a
            href="#contact"
            onClick={(e) => handleSectionLink(e, '#contact')}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#2b245d] px-5 py-2 text-sm font-medium text-white transition-all hover:bg-[#3d3578]"
          >
            Enquire Now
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
        <div className="lg:hidden border-t border-gray-200/70 bg-white/95 backdrop-blur-xl px-5 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleSectionLink(e, link.href)}
              className="block rounded-xl px-4 py-2.5 text-sm font-medium text-[#1f2937] hover:bg-[#F4F2FF] hover:text-[#2b245d] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/google-auth"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onNavigate('/google-auth');
            }}
            className="block rounded-xl px-4 py-2.5 text-sm font-medium text-[#2b245d] hover:bg-[#F4F2FF] transition-colors"
          >
            Google Sign-In &amp; Verification
          </a>
          <div className="pt-2">
            <a
              href="#contact"
              onClick={(e) => handleSectionLink(e, '#contact')}
              className="blur-btn w-full"
            >
              Enquire Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
