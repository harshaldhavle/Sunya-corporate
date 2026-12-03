import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '../data/corporateData';

export default function Navbar({ currentPath = '/', onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);

      if (currentPath !== '/') return;
      const sections = NAV_LINKS.filter((l) => l.href.startsWith('#')).map((l) =>
        l.href.slice(1)
      );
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

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentPath]);

  const handleSectionLink = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    if (href.startsWith('/')) {
      onNavigate(href);
      return;
    }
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

  const isHome = currentPath === '/';
  const isAtTop = isHome && !isScrolled && !mobileOpen;

  const headerPositionClass = isHome ? 'fixed top-0 left-0 right-0' : 'sticky top-0 left-0 right-0';
  const headerSurfaceClass = isAtTop
    ? 'bg-white/80 backdrop-blur-md border-b border-transparent'
    : 'bg-white/95 backdrop-blur-xl border-b border-gray-200/70';

  return (
    <header className={`${headerPositionClass} z-[100] transition-all duration-300 font-sans ${headerSurfaceClass}`}>
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-5 sm:px-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onNavigate('/');
          }}
          className="self-start flex items-start group shrink-0 relative z-10"
          aria-label={SITE_META.foundationName}
        >
          <img
            src="/sif-logo.webp"
            alt="SIFworld Logo"
            className="h-[78px] sm:h-[88px] w-auto object-contain origin-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </a>

        <nav className="hidden lg:flex items-center justify-center gap-1 text-[14px] font-medium">
          {NAV_LINKS.map((link) => {
            const isActive = link.href.startsWith('/')
              ? currentPath === link.href
              : isHome && activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleSectionLink(e, link.href)}
                className={`px-4 py-2 rounded-full transition-colors ${isActive
                    ? 'bg-[#F0FDF4] text-[#15803d]'
                    : 'text-[#1f2937] hover:bg-[#F0FDF4] hover:text-[#15803d]'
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
            className={`hidden sm:inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-colors ${currentPath === '/google-auth'
                ? 'bg-[#F0FDF4] text-[#15803d]'
                : 'text-[#1f2937] hover:bg-[#F0FDF4] hover:text-[#15803d]'
              }`}
          >
            Sign In
          </a>

          <a
            href="/enquire"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onNavigate('/enquire');
            }}
            className={`hidden sm:inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-medium transition-all ${currentPath === '/enquire'
                ? 'bg-[#15803d] text-white'
                : 'bg-[#111827] text-white hover:bg-[#15803d]'
              }`}
          >
            Enquire Now
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center rounded-full p-2 transition-colors text-[#111827] hover:bg-[#F0FDF4] hover:text-[#15803d]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-200/70 bg-white/95 backdrop-blur-xl px-5 pt-6 pb-5 space-y-1">
          {NAV_LINKS.map((link) => {
            const isActive = link.href.startsWith('/')
              ? currentPath === link.href
              : isHome && activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleSectionLink(e, link.href)}
                className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${isActive
                    ? 'bg-[#F0FDF4] text-[#15803d]'
                    : 'text-[#1f2937] hover:bg-[#F0FDF4] hover:text-[#15803d]'
                  }`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="/google-auth"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onNavigate('/google-auth');
            }}
            className="block rounded-xl px-4 py-2.5 text-sm font-medium text-[#15803d] hover:bg-[#F0FDF4] transition-colors"
          >
            Google Sign-In &amp; Verification
          </a>
          <div className="pt-2">
            <a
              href="/enquire"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                onNavigate('/enquire');
              }}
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
