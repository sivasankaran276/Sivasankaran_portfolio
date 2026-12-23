import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, CheckCircle2, Cpu, FileSpreadsheet, Layers, Link2, Terminal, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { useModalAccessibility } from '../hooks/useModalAccessibility';
import { IntelliPumpSimulator } from './IntelliPumpSimulator';
import { NitiVahanSimulator } from './NitiVahanSimulator';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const [copied, setCopied] = useState(false);

  useModalAccessibility({
    isOpen: Boolean(project),
    onClose,
    containerRef: dialogRef,
  });

  useEffect(() => {
    setCopied(false);
    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, [project?.id]);

  const handleCopyLink = async () => {
    if (!project) return;
    const shareUrl = `${window.location.origin}/?project=${encodeURIComponent(project.id)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareUrl;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl focus:outline-none"
          >
            {/* Header */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#E5E7EB] bg-[#FAFAFA] px-5 py-4 sm:px-6 sm:py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-medium text-[#0F766E]">
                    {project.subtitle}
                  </span>
                  <span className="text-[#CBD5E1]">·</span>
                  <span className="font-mono text-xs text-[#64748B]">{project.year}</span>
                  {project.verificationStage && (
                    <>
                      <span className="text-[#CBD5E1]" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-mono text-[11px] text-[#64748B]">
                        {project.verificationStage}
                      </span>
                    </>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1 text-2xl font-extrabold tracking-[-0.03em] text-[#111111]"
                >
                  {project.title}
                </h3>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <motion.button
                  type="button"
                  onClick={handleCopyLink}
                  aria-label="Copy direct link"
                  title={copied ? 'Link copied' : 'Copy direct link'}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  className={`inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border bg-white transition-colors ${
                    copied
                      ? 'border-[#0F766E] text-[#0F766E]'
                      : 'border-[#E5E7EB] text-[#4B5563] hover:border-[#111111] hover:text-[#111111]'
                  }`}
                >
                  {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
                </motion.button>
                <motion.button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#4B5563] transition-colors hover:border-[#111111] hover:text-[#111111]"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>
            </div>

            {/* Scrollable Modal Content */}
            <div className="overflow-y-auto">
              {/* Interactive Digital Twin Simulator for IntelliPump Twin */}
              {project.id === 'intellipump-twin' && <IntelliPumpSimulator />}

              {/* Interactive RViz / Nav2 Path-Planner for e-Yantra Niti Vahan */}
              {project.id === 'eyantra-niti-vahan' && <NitiVahanSimulator />}

              {/* Structured 4-Section Editorial Case Study */}
              <div className="space-y-7 px-5 py-6 sm:px-6">
                {/* 1. Overview & Problem */}
                <section aria-labelledby="section-overview-problem">
                  <h4
                    id="section-overview-problem"
                    className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#0F766E] uppercase"
                  >
                    01 · Overview &amp; Problem
                  </h4>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#4B5563]">
                    {project.caseStudy.overview}
                  </p>
                  <div className="mt-3.5 rounded-xl border border-[#E5E7EB] bg-[#F7F7F7] px-4 py-3.5">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#B45A27] uppercase">
                      Problem Statement
                    </span>
                    <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                      {project.caseStudy.challenge}
                    </p>
                  </div>
                </section>

                {/* 2. System Architecture */}
                <section aria-labelledby="section-architecture" className="border-t border-[#F0F1F3] pt-6">
                  <h4
                    id="section-architecture"
                    className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#0F766E] uppercase"
                  >
                    <Layers className="h-3.5 w-3.5 text-[#0F766E]" />
                    <span>02 · System Architecture</span>
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {project.caseStudy.architecture.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4B5563]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B45A27]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* 3. Key Technical Specs (Compact 2-Column Table + Stack Summary) */}
                <section aria-labelledby="section-specs" className="border-t border-[#F0F1F3] pt-6">
                  <h4
                    id="section-specs"
                    className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#0F766E] uppercase"
                  >
                    <FileSpreadsheet className="h-3.5 w-3.5 text-[#0F766E]" />
                    <span>03 · Key Technical Specs</span>
                  </h4>

                  <div className="mt-3 overflow-hidden rounded-xl border border-[#E5E7EB]">
                    <table className="w-full border-collapse text-left text-sm">
                      <tbody className="divide-y divide-[#E5E7EB]">
                        {project.caseStudy.specs.map((spec) => (
                          <tr key={spec.label} className="bg-white even:bg-[#FAFAFA]">
                            <th
                              scope="row"
                              className="w-[38%] px-4 py-2.5 font-mono text-[11px] font-semibold tracking-wide text-[#64748B] uppercase sm:w-[34%]"
                            >
                              {spec.label}
                            </th>
                            <td className="px-4 py-2.5 text-[13px] font-medium text-[#111111]">
                              {spec.value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Hardware & Software Tag Strip */}
                  <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-3">
                      <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#B45A27] uppercase">
                        <Cpu className="h-3 w-3" />
                        <span>Hardware</span>
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {project.caseStudy.hardwareStack.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-[#E5E7EB] bg-white px-2 py-0.5 font-mono text-[11px] text-[#4B5563]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-3">
                      <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#0F766E] uppercase">
                        <Terminal className="h-3 w-3" />
                        <span>Software</span>
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {project.caseStudy.softwareStack.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-[#E5E7EB] bg-white px-2 py-0.5 font-mono text-[11px] text-[#4B5563]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>

                {/* 4. Outcome */}
                <section aria-labelledby="section-outcome" className="border-t border-[#F0F1F3] pt-6">
                  <h4
                    id="section-outcome"
                    className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#0F766E] uppercase"
                  >
                    04 · Outcome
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
                </section>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
