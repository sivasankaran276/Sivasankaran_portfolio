import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Cpu, Layers, Terminal, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E5E7EB] bg-[#FAFAFA] px-6 py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-medium text-[#C26D3A]">
                    {project.subtitle}
                  </span>
                  <span className="text-[#D1D5DB]">·</span>
                  <span className="font-mono text-xs text-[#6B7280]">{project.year}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1 text-2xl font-extrabold tracking-[-0.03em] text-[#111111]"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#4B5563] transition-colors hover:border-[#111111] hover:text-[#111111]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-6 overflow-y-auto px-6 py-6">
              <div>
                <h4 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#6B7280] uppercase">
                  Overview
                </h4>
                <p className="mt-2 text-[15px] leading-relaxed text-[#111111]">
                  {project.caseStudy.overview}
                </p>
              </div>

              <div className="rounded-xl border border-[#E5E7EB] bg-[#F7F7F7] p-4 sm:p-5">
                <h4 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#6B7280] uppercase">
                  Engineering Problem
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                  {project.caseStudy.challenge}
                </p>
              </div>

              <div>
                <h4 className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#6B7280] uppercase">
                  <Layers className="h-3.5 w-3.5 text-[#0F766E]" />
                  <span>System Architecture</span>
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.caseStudy.architecture.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4B5563]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C26D3A]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Split Hardware & Software Stacks */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#E5E7EB] p-4">
                  <h4 className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#C26D3A] uppercase">
                    <Cpu className="h-3.5 w-3.5" />
                    <span>Hardware Stack</span>
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.caseStudy.hardwareStack.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1 font-mono text-[11px] text-[#111111]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-[#E5E7EB] p-4">
                  <h4 className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#0F766E] uppercase">
                    <Terminal className="h-3.5 w-3.5" />
                    <span>Software Stack</span>
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.caseStudy.softwareStack.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1 font-mono text-[11px] text-[#111111]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#6B7280] uppercase">
                  Key Outcomes
                </h4>
                <ul className="mt-3 space-y-2">
                  {project.caseStudy.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4B5563]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
