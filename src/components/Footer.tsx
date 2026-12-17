import { ArrowUp, FileText } from 'lucide-react';
import { SITE_META } from '../data/portfolio';

interface FooterProps {
  onOpenRecruiterView: () => void;
}

export function Footer({ onOpenRecruiterView }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-[#E5E7EB] bg-white">
      {/* Signature Top-Edge Circular Back-to-Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
        className="group absolute -top-5 left-1/2 inline-flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#4B5563] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#111111] hover:bg-[#111111] hover:text-white hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#111111]/20"
      >
        <ArrowUp className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
      </button>

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 pt-9 pb-7 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
          <p className="font-mono text-xs text-[#6B7280]">
            &copy; {SITE_META.copyrightYear} {SITE_META.name}
          </p>
          <span className="hidden text-[#E5E7EB] sm:inline" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            onClick={onOpenRecruiterView}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1 font-mono text-[11px] font-medium text-[#374151] transition-all duration-200 hover:border-[#111111] hover:bg-[#111111] hover:text-white"
          >
            <FileText className="h-3 w-3" />
            <span>Recruiter Quick View</span>
          </button>
        </div>

        <p className="text-xs text-[#9CA3AF]">
          Electronics, Instrumentation &amp; Robotics · Puducherry, India
        </p>
      </div>
    </footer>
  );
}
