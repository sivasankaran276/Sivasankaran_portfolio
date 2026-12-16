import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { FileText, Mail, Menu, Search, X } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '../data/portfolio';

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2A10 10 0 0 0 2 12C2 16.42 4.87 20.17 8.84 21.5C9.34 21.58 9.5 21.27 9.5 21C9.5 20.77 9.5 20.14 9.5 19.31C6.73 19.91 6.14 17.97 6.14 17.97C5.68 16.81 5.03 16.5 5.03 16.5C4.12 15.88 5.1 15.9 5.1 15.9C6.1 15.97 6.63 16.93 6.63 16.93C7.5 18.45 8.97 18 9.54 17.76C9.63 17.11 9.89 16.67 10.17 16.42C7.95 16.17 5.62 15.31 5.62 11.5C5.62 10.39 6 9.5 6.65 8.79C6.55 8.54 6.2 7.5 6.75 6.15C6.75 6.15 7.59 5.88 9.5 7.17C10.29 6.95 11.15 6.84 12 6.84C12.85 6.84 13.71 6.95 14.5 7.17C16.41 5.88 17.25 6.15 17.25 6.15C17.8 7.5 17.45 8.54 17.35 8.79C18 9.5 18.38 10.39 18.38 11.5C18.38 15.32 16.04 16.16 13.81 16.41C14.17 16.72 14.5 17.33 14.5 18.26C14.5 19.6 14.5 20.68 14.5 21C14.5 21.27 14.66 21.59 15.17 21.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function MonogramLogo() {
  return (
    <a
      href="#top"
      aria-label="Sivasankaran G — Back to top"
      className="group inline-flex items-center gap-2.5 focus:outline-none"
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-neutral-700 transition-colors duration-200 group-hover:border-[#C26D3A]">
        <svg
          viewBox="0 0 36 36"
          className="h-7 w-7 text-white transition-colors duration-200"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M15.8 13.2C15.2 11.9 13.9 11.2 12.2 11.2C10.1 11.2 8.7 12.4 8.7 14C8.7 15.5 9.9 16.3 12.2 16.8L13.5 17.1C15.5 17.6 16.5 18.6 16.5 20.3C16.5 22.3 14.8 23.8 12.2 23.8C10 23.8 8.5 22.8 7.9 21.3"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M27.3 14.2C26.5 12.3 24.7 11.2 22.6 11.2C19.6 11.2 17.5 13.7 17.5 17.5C17.5 21.3 19.6 23.8 22.7 23.8C25.5 23.8 27.5 21.9 27.5 19.1V17.9H22.8"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="hidden font-mono text-[11px] font-medium tracking-[0.22em] text-neutral-400 uppercase transition-colors group-hover:text-white sm:inline">
        {SITE_META.monogram}
      </span>
    </a>
  );
}

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    if (typeof navigator !== 'undefined') {
      setIsMac(/Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent));
    }
  }, []);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.replace('#', ''));
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      if (window.scrollY < 180) {
        setActiveSection('');
        return;
      }

      // Check bottom of document so "contact" activates reliably
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection('contact');
        return;
      }

      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-16 bg-[#111111]/96 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <MonogramLogo />

        {/* Center Editorial Links with Scroll-Spy Highlight */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const id = link.href.replace('#', '');
            const isActive = activeSection === id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 text-[13px] tracking-wide transition-colors duration-200 ${
                  isActive ? 'font-medium text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="navActiveUnderline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[#C26D3A]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Social Icons + Command Palette + Resume Button */}
        <div className="hidden items-center gap-3 md:flex">
          <div className="flex items-center gap-3 pr-1">
            <a
              href={SITE_META.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-neutral-400 transition-colors duration-200 hover:text-white"
            >
              <LinkedInIcon className="h-[18px] w-[18px]" />
            </a>
            <a
              href={SITE_META.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-neutral-400 transition-colors duration-200 hover:text-white"
            >
              <GitHubIcon className="h-[18px] w-[18px]" />
            </a>
            <a
              href={`mailto:${SITE_META.email}`}
              aria-label="Send email"
              className="text-neutral-400 transition-colors duration-200 hover:text-white"
            >
              <Mail className="h-[17px] w-[17px]" />
            </a>
          </div>

          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            title="Quick search & actions (Ctrl+K / Cmd+K)"
            className="inline-flex items-center gap-1.5 rounded-md border border-neutral-800 bg-neutral-900/80 px-2.5 py-1.5 font-mono text-[11px] font-medium text-neutral-300 transition-all duration-200 hover:border-neutral-600 hover:bg-neutral-800 hover:text-white"
          >
            <Search className="h-3 w-3 text-neutral-400" />
            <span>{isMac ? '⌘K' : 'Ctrl K'}</span>
          </button>

          <a
            href={SITE_META.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-neutral-700 px-3.5 py-1.5 text-xs font-medium tracking-wide text-neutral-100 transition-all duration-200 hover:border-[#C26D3A] hover:bg-[#C26D3A]/15 hover:text-white"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Actions: Quick Search + Hamburger */}
        <div className="flex items-center gap-1.5 md:hidden">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-neutral-800 bg-neutral-900/80 px-2.5 font-mono text-[11px] text-neutral-300 transition-colors hover:border-neutral-600 hover:text-white"
          >
            <Search className="h-3.5 w-3.5" />
            <span>{isMac ? '⌘K' : 'Ctrl K'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-neutral-300 transition-colors hover:text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Razor-thin 2px Scroll Progress Bar */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-neutral-800/80">
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="h-full w-full origin-left bg-gradient-to-r from-[#C26D3A] via-[#8F5330] to-[#3A3A3A]"
        />
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-neutral-800 bg-[#111111] px-6 py-5 shadow-xl md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2 text-sm tracking-wide transition-colors ${
                    isActive ? 'font-medium text-white' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isActive ? 'bg-[#C26D3A]' : 'bg-transparent'
                    }`}
                  />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="mt-5 flex items-center justify-between border-t border-neutral-800 pt-4">
            <div className="flex items-center gap-4">
              <a
                href={SITE_META.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="text-neutral-400 hover:text-white"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
              <a
                href={SITE_META.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="text-neutral-400 hover:text-white"
              >
                <GitHubIcon className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${SITE_META.email}`}
                aria-label="Send email"
                className="text-neutral-400 hover:text-white"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>

            <a
              href={SITE_META.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-md border border-neutral-700 px-3 py-1.5 text-xs font-medium text-neutral-100 hover:border-[#C26D3A]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
