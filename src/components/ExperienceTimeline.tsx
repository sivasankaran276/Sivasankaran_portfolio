import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, FileText } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import type { PdfDocumentPreview } from './PdfPreviewModal';
import { RfAntennaPlotter } from './RfAntennaPlotter';

const SNAPPY_SPRING = {
  type: 'spring' as const,
  stiffness: 450,
  damping: 32,
};

interface ExperienceTimelineProps {
  onOpenPdf: (doc: PdfDocumentPreview) => void;
}

export function ExperienceTimeline({ onOpenPdf }: ExperienceTimelineProps) {
  const [showRfSim, setShowRfSim] = useState(false);

  return (
    <section
      id="experience"
      className="border-b border-[#E5E7EB] bg-[#F7F7F7] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Hairline Header */}
        <div className="section-divider mb-14 lg:mb-16">
          <h2 className="inline-flex shrink-0 items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.24em] text-[#B45A27] uppercase">
            <span className="h-[1.5px] w-5 bg-[#B45A27]/70" aria-hidden="true" />
            <span>Experience</span>
            <span className="h-[1.5px] w-5 bg-[#B45A27]/70" aria-hidden="true" />
          </h2>
        </div>

        {/* Clean Vertical Internship List */}
        <div className="space-y-5">
          {EXPERIENCES.map((item) => (
            <article
              key={item.id}
              id={`exp-${item.id}`}
              className="scroll-mt-24 rounded-xl border border-[#E5E7EB] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#111111]/30 hover:shadow-md sm:p-7"
            >
              {/* Top Row: Role & Organization + Period & Location */}
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="text-base font-bold tracking-[-0.015em] text-[#111111] sm:text-lg">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs font-medium text-[#0F766E]">
                    {item.organization}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[#64748B] sm:text-right">
                  <span>{item.period}</span>
                  <span className="text-[#CBD5E1]">·</span>
                  <span>{item.location}</span>
                </div>
              </div>

              {/* Concise Factual Highlights */}
              <ul className="mt-4 space-y-1.5">
                {item.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4B5563]"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#9CA3AF]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Footer Row: Optional Mentor / ID + Tactile Pill Actions */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0F1F3] pt-3.5 text-xs">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[#64748B]">
                  {item.mentor && <span>Mentor: {item.mentor}</span>}
                  {item.credentialId && (
                    <span className="font-mono text-[11px] text-[#64748B]">
                      {item.credentialId}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {item.id === 'drdo-diat-2025' && (
                    <motion.button
                      type="button"
                      onClick={() => setShowRfSim((prev) => !prev)}
                      aria-expanded={showRfSim}
                      whileTap={{ scale: 0.96 }}
                      transition={SNAPPY_SPRING}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] font-medium transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]/25 ${
                        showRfSim
                          ? 'border-[#0F766E] bg-[#0F766E] text-white shadow-2xs'
                          : 'border-[#D1D5DB] bg-[#FAFAFA] text-[#4B5563] hover:border-[#0F766E] hover:bg-[#0F766E]/5 hover:text-[#0F766E]'
                      }`}
                    >
                      <Activity className="h-3.5 w-3.5" />
                      <span>{showRfSim ? 'Hide S11 plot' : 'S11 plot'}</span>
                    </motion.button>
                  )}

                  <motion.button
                    type="button"
                    onClick={() =>
                      onOpenPdf({
                        id: `cred-${item.id}`,
                        title: item.certificateTitle,
                        url: item.certificateUrl,
                        subtitle: `${item.organization} · ${item.period}`,
                        credentialId: item.credentialId,
                      })
                    }
                    whileTap={{ scale: 0.96 }}
                    transition={SNAPPY_SPRING}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D1D5DB] bg-white px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#111111] transition-all duration-150 hover:border-[#111111] hover:bg-[#111111] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/20"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>View Certificate</span>
                  </motion.button>
                </div>
              </div>

              {/* Collapsible RF S11 Plot for DIAT · DRDO */}
              {item.id === 'drdo-diat-2025' && (
                <AnimatePresence initial={false}>
                  {showRfSim && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, y: -6 }}
                      animate={{ opacity: 1, height: 'auto', y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -6 }}
                      transition={{
                        height: { type: 'spring', stiffness: 380, damping: 32 },
                        y: { type: 'spring', stiffness: 420, damping: 32 },
                        opacity: { duration: 0.2 },
                      }}
                      className="overflow-hidden"
                    >
                      <RfAntennaPlotter />
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
