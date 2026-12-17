import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { SITE_META } from '../data/portfolio';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-[#E5E7EB] bg-white">
      {/* Top-Edge Circular Back-to-Top Button */}
      <div className="absolute -top-5 left-1/2 -translate-x-1/2">
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          whileTap={{ scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 450, damping: 32 }}
          className="group inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#4B5563] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#111111] hover:bg-[#111111] hover:text-white active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#111111]/20"
        >
          <ArrowUp className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
        </motion.button>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 pt-9 pb-7 sm:flex-row sm:px-6 lg:px-8">
        <p className="font-mono text-xs text-[#64748B]">
          &copy; {SITE_META.copyrightYear}{' '}
          <span className="font-medium text-[#111111]">{SITE_META.name}</span>
        </p>

        <p className="text-xs text-[#64748B]">
          <span className="text-[#4B5563]">Electronics, Instrumentation &amp; Robotics</span>
          <span className="mx-1.5 text-[#CBD5E1]" aria-hidden="true">
            ·
          </span>
          <span>Puducherry, India</span>
        </p>
      </div>
    </footer>
  );
}
