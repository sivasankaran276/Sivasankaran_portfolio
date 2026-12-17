import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EXPERIENCES } from '../data/portfolio';
import type { PdfDocumentPreview } from './PdfPreviewModal';
import { RfAntennaPlotter } from './RfAntennaPlotter';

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
          <h2 className="shrink-0 font-mono text-[11px] font-semibold tracking-[0.24em] text-[#6B7280] uppercase">
            Experience
          </h2>
        </div>

        {/* Clean Vertical Internship List */}
        <div className="space-y-5">
          {EXPERIENCES.map((item) => (
            <article
              key={item.id}
              id={`exp-${item.id}`}
              className="scroll-mt-24 rounded-xl border border-[#E5E7EB] bg-white p-6 transition-colors duration-200 hover:border-[#9CA3AF] sm:p-7"
            >
              {/* Top Row: Role & Organization + Period & Location */}
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="text-base font-bold tracking-[-0.015em] text-[#111111] sm:text-lg">
                    {item.organization}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-[#6B7280]">{item.role}</p>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[#6B7280] sm:text-right">
                  <span>{item.period}</span>
                  <span className="text-[#D1D5DB]">·</span>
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

              {/* Quiet Footer Row: Optional Mentor / ID + Plain Text Links */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0F1F3] pt-3.5 text-xs">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[#6B7280]">
                  {item.mentor && <span>Mentor: {item.mentor}</span>}
                  {item.credentialId && (
                    <span className="font-mono text-[11px] text-[#9CA3AF]">
                      {item.credentialId}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  {item.id === 'drdo-diat-2025' && (
                    <button
                      type="button"
                      onClick={() => setShowRfSim((prev) => !prev)}
                      aria-expanded={showRfSim}
                      className="font-mono text-xs text-[#6B7280] underline decoration-[#D1D5DB] underline-offset-4 transition-colors hover:text-[#111111] hover:decoration-[#111111]"
                    >
                      {showRfSim ? 'Hide S11 plot' : 'S11 plot'}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      onOpenPdf({
                        title: item.certificateTitle,
                        url: item.certificateUrl,
                        subtitle: `${item.organization} · ${item.period}`,
                        credentialId: item.credentialId,
                      })
                    }
                    className="font-mono text-xs font-medium text-[#111111] underline decoration-[#D1D5DB] underline-offset-4 transition-colors hover:text-[#C26D3A] hover:decoration-[#C26D3A]"
                  >
                    Certificate
                  </button>
                </div>
              </div>

              {/* Collapsible RF S11 Plot for DIAT · DRDO */}
              {item.id === 'drdo-diat-2025' && (
                <AnimatePresence initial={false}>
                  {showRfSim && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: 'easeInOut' }}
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
