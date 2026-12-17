import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, ChevronUp, FileText, MapPin, Radio, User } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import type { PdfDocumentPreview } from './PdfPreviewModal';
import { RfAntennaPlotter } from './RfAntennaPlotter';

interface ExperienceTimelineProps {
  onOpenPdf: (doc: PdfDocumentPreview) => void;
  highlightedId?: string | null;
}

export function ExperienceTimeline({ onOpenPdf, highlightedId }: ExperienceTimelineProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [showRfSim, setShowRfSim] = useState(false);

  return (
    <section id="experience" className="border-b border-[#E5E7EB] bg-[#F7F7F7] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Hairline Header */}
        <div className="section-divider mb-14 lg:mb-16">
          <h2 className="shrink-0 font-mono text-[11px] font-semibold tracking-[0.24em] text-[#6B7280] uppercase">
            Experience &amp; Internships
          </h2>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-7 sm:pl-11">
          {/* Crisp Vertical Hairline Rail */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[7px] w-px bg-[#E5E7EB] sm:left-[11px]"
          />

          <div className="space-y-7">
            {EXPERIENCES.map((item, idx) => {
              const isLatest = idx === 0;
              const anchorId = `exp-${item.id}`;
              const isFocused = highlightedId === anchorId;
              const isDimmed = hoveredId !== null && hoveredId !== item.id;

              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() =>
                    setHoveredId((current) => (current === item.id ? null : current))
                  }
                  className={`transition-opacity duration-300 ${
                    isDimmed ? 'md:opacity-[0.58]' : 'opacity-100'
                  }`}
                >
                  <motion.article
                    id={anchorId}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="group relative scroll-mt-24"
                  >
                    {/* Timeline Node: Latest role highlighted in copper */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-7 -left-[26px] h-3.5 w-3.5 rounded-full border-2 transition-all duration-200 sm:-left-[38px] ${
                        isLatest || isFocused
                          ? 'border-[#C26D3A] bg-[#C26D3A] ring-4 ring-[#C26D3A]/15'
                          : 'border-[#9CA3AF] bg-white group-hover:border-[#111111] group-hover:bg-[#111111]'
                      }`}
                    />

                    <div
                      className={`rounded-xl border bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-300 hover:border-[#111111] hover:shadow-lg hover:shadow-black/[0.05] sm:p-7 ${
                        isFocused
                          ? 'border-[#C26D3A] ring-2 ring-[#C26D3A]/20'
                          : 'border-[#E5E7EB]'
                      }`}
                    >
                    {/* Top Row: Role & Org + Date Pill */}
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-mono text-xs font-medium text-[#C26D3A]">{item.role}</p>
                          {isLatest && (
                            <span className="rounded-full bg-[#C26D3A]/10 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#C26D3A] uppercase">
                              Latest
                            </span>
                          )}
                        </div>
                        <h3 className="mt-1.5 text-lg font-bold tracking-[-0.02em] text-[#111111] sm:text-xl">
                          {item.organization}
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F7F7F7] px-3 py-1 font-mono text-[11px] font-medium text-[#111111]">
                          <Calendar className="h-3 w-3 text-[#6B7280]" />
                          {item.period}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-[#6B7280]">
                          <MapPin className="h-3 w-3 text-[#9CA3AF]" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    {/* Summary & Highlights */}
                    <p className="mt-4 text-sm leading-relaxed text-[#4B5563]">{item.summary}</p>

                    <ul className="mt-3.5 space-y-2">
                      {item.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#4B5563]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D1D5DB]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Footer Row: Mentor / Credential ID + Tactile View Certificate Button */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0F1F3] pt-4">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#4B5563]">
                        {item.mentor && (
                          <span className="inline-flex items-center gap-1.5">
                            <User className="h-3.5 w-3.5 text-[#0F766E]" />
                            <span>
                              Mentor:{' '}
                              <strong className="font-semibold text-[#111111]">{item.mentor}</strong>
                            </span>
                          </span>
                        )}
                        {item.credentialId && (
                          <span className="rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-0.5 font-mono text-[11px] text-[#4B5563]">
                            ID: {item.credentialId}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {item.id === 'drdo-diat-2025' && (
                          <button
                            type="button"
                            onClick={() => setShowRfSim((prev) => !prev)}
                            aria-expanded={showRfSim}
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold shadow-2xs transition-all duration-200 hover:-translate-y-0.5 ${
                              showRfSim
                                ? 'border-[#111111] bg-[#111111] text-white'
                                : 'border-[#0F766E]/35 bg-[#0F766E]/6 text-[#0F766E] hover:border-[#0F766E] hover:bg-[#0F766E] hover:text-white'
                            }`}
                          >
                            {showRfSim ? (
                              <>
                                <ChevronUp className="h-3.5 w-3.5" />
                                <span>Hide Simulation</span>
                              </>
                            ) : (
                              <>
                                <Radio className="h-3.5 w-3.5" />
                                <span>Inspect RF Simulation ↗</span>
                              </>
                            )}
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
                          className="inline-flex items-center gap-2 rounded-lg border border-[#D1D5DB] bg-white px-4 py-2 text-xs font-semibold text-[#111111] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#111111] hover:bg-[#111111] hover:text-white"
                        >
                          <FileText className="h-3.5 w-3.5 text-[#C26D3A]" />
                          <span>View Certificate</span>
                        </button>
                      </div>
                    </div>

                    {/* Collapsible Interactive RF Simulation for DIAT · DRDO */}
                    {item.id === 'drdo-diat-2025' && (
                      <AnimatePresence initial={false}>
                        {showRfSim && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <RfAntennaPlotter />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                    </div>
                  </motion.article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
