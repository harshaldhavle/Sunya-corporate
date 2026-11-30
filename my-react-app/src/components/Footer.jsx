import InstagramIcon from './InstagramIcon';
import { SITE_META } from '../data/corporateData';

export default function Footer() {
  return (
    <footer className="w-full border-t border-neutral-200/60 bg-white/80 py-10 font-sans">
      <div className="page-container grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2.5">
            <img
              src="/sif-logo.webp"
              alt="SIFworld Logo"
              className="h-10 w-auto object-contain"
            />
            <span className="font-semibold text-[#111827]">{SITE_META.brandName}</span>
          </div>
          <p className="mt-3 text-sm text-neutral-600 leading-relaxed">
            Sunya Corporate Reset · Creating Peace, Prosperity &amp; Mindful Workplaces.
          </p>
        </div>

        <div>
          <p className="font-medium text-[#111827]">Program</p>
          <ul className="mt-2.5 space-y-2 text-sm text-neutral-600">
            <li>
              <a className="hover:underline hover:text-[#2b245d]" href="#reality">
                Workplace Reality
              </a>
            </li>
            <li>
              <a className="hover:underline hover:text-[#2b245d]" href="#approach">
                The Simple Reset
              </a>
            </li>
            <li>
              <a className="hover:underline hover:text-[#2b245d]" href="#start-free">
                Free Daily Video
              </a>
            </li>
            <li>
              <a className="hover:underline hover:text-[#2b245d]" href="#experience">
                Monthly Corporate Reset
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-medium text-[#111827]">SIFworld</p>
          <ul className="mt-2.5 space-y-2 text-sm text-neutral-600">
            <li>
              <a
                className="hover:underline hover:text-[#2b245d]"
                href={SITE_META.mainSiteUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                sifworld.com
              </a>
            </li>
            <li>
              <a
                className="hover:underline hover:text-[#2b245d]"
                href="https://sifworld.com/meditation"
                target="_blank"
                rel="noopener noreferrer"
              >
                Sunya Meditation
              </a>
            </li>
            <li>
              <a
                className="hover:underline hover:text-[#2b245d]"
                href="https://sifworld.com/impact-stories"
                target="_blank"
                rel="noopener noreferrer"
              >
                Impact Stories
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-medium text-[#111827]">Contact</p>
          <ul className="mt-2.5 space-y-2 text-sm text-neutral-600">
            <li>
              <a
                className="hover:underline hover:text-[#2b245d] break-all"
                href={`mailto:${SITE_META.email}`}
              >
                {SITE_META.email}
              </a>
            </li>
            <li>
              <a className="hover:underline hover:text-[#2b245d]" href={`tel:${SITE_META.phone}`}>
                {SITE_META.phone}
              </a>
            </li>
            <li>
              <a
                className="hover:underline hover:text-[#2b245d]"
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

      <div className="page-container mt-8 flex flex-col items-center justify-between gap-4 border-t border-neutral-200/60 pt-6 text-xs text-neutral-500 sm:flex-row">
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center sm:justify-start">
          <span>
            © {new Date().getFullYear()} {SITE_META.foundationName}
          </span>
          <span className="text-neutral-300">·</span>
          <span>Sunya Corporate Reset · Pause. Observe. Reset.</span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={SITE_META.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Sunya Meditation Studio on Instagram"
            className="text-neutral-500 hover:text-[#2b245d] transition-colors"
          >
            <InstagramIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
