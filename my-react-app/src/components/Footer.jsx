import InstagramIcon from './InstagramIcon';
import { SITE_META } from '../data/corporateData';

export default function Footer({ onNavigate }) {
  const goTo = (e, path, hash = '') => {
    e.preventDefault();
    onNavigate(path, hash);
  };

  return (
    <footer className="w-full border-t border-neutral-200/60 bg-white py-9 font-sans">
      <div className="page-container grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
        <div className="col-span-1 sm:col-span-2 md:col-span-1">
          <div className="flex items-center gap-2.5">
            <img
              src="/sif-logo.webp"
              alt="SIFworld Logo"
              className="h-9 w-auto object-contain"
            />
            <span className="font-semibold text-[#111827]">{SITE_META.brandName}</span>
          </div>
          <p className="mt-3 text-sm text-neutral-500 leading-relaxed">
            Sunya Corporate Reset · Mindful workplaces by Sunyatee International Foundation.
          </p>
        </div>

        <div>
          <p className="font-medium text-sm text-[#111827]">Program</p>
          <ul className="mt-3 space-y-2 text-sm text-neutral-600">
            <li>
              <a
                className="hover:text-[#15803d] transition-colors"
                href="#reality"
                onClick={(e) => goTo(e, '/', '#reality')}
              >
                Workplace Reality
              </a>
            </li>
            <li>
              <a
                className="hover:text-[#15803d] transition-colors"
                href="#approach"
                onClick={(e) => goTo(e, '/', '#approach')}
              >
                The Simple Reset
              </a>
            </li>
            <li>
              <a
                className="hover:text-[#15803d] transition-colors"
                href="#start-free"
                onClick={(e) => goTo(e, '/', '#start-free')}
              >
                Free Daily Video
              </a>
            </li>
            <li>
              <a
                className="hover:text-[#15803d] transition-colors"
                href="#experience"
                onClick={(e) => goTo(e, '/', '#experience')}
              >
                Monthly Corporate Reset
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-medium text-sm text-[#111827]">Verification &amp; Legal</p>
          <ul className="mt-3 space-y-2 text-sm text-neutral-600">
            <li>
              <a
                className="hover:text-[#15803d] transition-colors"
                href="/google-auth"
                onClick={(e) => goTo(e, '/google-auth')}
              >
                Google Sign-In
              </a>
            </li>
            <li>
              <a
                className="hover:text-[#15803d] transition-colors"
                href="/privacy-policy"
                onClick={(e) => goTo(e, '/privacy-policy')}
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                className="hover:text-[#15803d] transition-colors"
                href="/terms"
                onClick={(e) => goTo(e, '/terms')}
              >
                Terms of Service
              </a>
            </li>
            <li>
              <a
                className="hover:text-[#15803d] transition-colors"
                href={SITE_META.mainSiteUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                sifworld.com
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-medium text-sm text-[#111827]">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-neutral-600">
            <li>
              <a
                className="hover:text-[#15803d] font-medium text-[#111827] transition-colors"
                href="/enquire"
                onClick={(e) => goTo(e, '/enquire')}
              >
                Enquire Now
              </a>
            </li>
            <li>
              <a
                className="hover:text-[#15803d] transition-colors break-all"
                href={`mailto:${SITE_META.email}`}
              >
                {SITE_META.email}
              </a>
            </li>
            <li>
              <a className="hover:text-[#15803d] transition-colors" href={`tel:${SITE_META.phone}`}>
                {SITE_META.phone}
              </a>
            </li>
            <li>
              <a
                className="hover:text-[#15803d] transition-colors"
                href={SITE_META.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {SITE_META.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="page-container mt-10 flex flex-col items-center justify-between gap-4 border-t border-neutral-200/60 pt-6 text-xs text-neutral-500 sm:flex-row">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center sm:justify-start">
          <span>
            © {new Date().getFullYear()} {SITE_META.foundationName}
          </span>
          <span className="text-neutral-300">·</span>
          <a
            href="/privacy-policy"
            onClick={(e) => goTo(e, '/privacy-policy')}
            className="hover:text-[#15803d] underline underline-offset-2"
          >
            Privacy Policy
          </a>
          <span className="text-neutral-300">·</span>
          <a
            href="/terms"
            onClick={(e) => goTo(e, '/terms')}
            className="hover:text-[#15803d] underline underline-offset-2"
          >
            Terms of Service
          </a>
        </div>
        <a
          href={SITE_META.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Sunya Meditation Studio on Instagram"
          className="text-neutral-500 hover:text-[#15803d] transition-colors"
        >
          <InstagramIcon className="h-5 w-5" />
        </a>
      </div>
    </footer>
  );
}
