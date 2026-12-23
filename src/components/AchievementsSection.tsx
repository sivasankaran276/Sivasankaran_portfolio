import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CREDENTIALS, type CredentialCategory } from '../data/portfolio';
import type { PdfDocumentPreview } from './PdfPreviewModal';

type FilterTab = 'All' | CredentialCategory;

const FILTER_TABS: FilterTab[] = ['All', 'Internships', 'Awards & Programs', 'Community'];

const SNAPPY_SPRING = {
  type: 'spring' as const,
  stiffness: 450,
  damping: 32,
};

interface AchievementsSectionProps {
  onOpenPdf: (doc: PdfDocumentPreview) => void;
}

export function AchievementsSection({ onOpenPdf }: AchievementsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');

  const filteredCredentials =
    activeFilter === 'All'
      ? CREDENTIALS
      : CREDENTIALS.filter((item) => item.category === activeFilter);

  return (
    <section
      id="certificates"
      className="border-b border-[#E5E7EB] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Hairline Header */}
        <div className="section-divider mb-10">
          <h2 className="inline-flex shrink-0 items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.24em] text-[#B45A27] uppercase">
            <span className="h-[1.5px] w-5 bg-[#B45A27]/70" aria-hidden="true" />
            <span>Credentials &amp; Certificates</span>
            <span className="h-[1.5px] w-5 bg-[#B45A27]/70" aria-hidden="true" />
          </h2>
        </div>

        {/* Animated Sliding Pill Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter credentials by category"
          className="mb-8 inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E5E7EB] bg-[#F7F7F7] p-1"
        >
          {FILTER_TABS.map((tab) => {
            const isSelected = activeFilter === tab;
            const count =
              tab === 'All'
                ? CREDENTIALS.length
                : CREDENTIALS.filter((c) => c.category === tab).length;

            return (
              <motion.button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(tab)}
                whileTap={{ scale: 0.95 }}
                transition={SNAPPY_SPRING}
                className={`relative cursor-pointer rounded-lg px-3.5 py-1.5 text-xs transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/20 ${
                  isSelected
                    ? 'font-semibold text-white'
                    : 'font-medium text-[#4B5563] hover:text-[#111111]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="activeFilterPill"
                    transition={SNAPPY_SPRING}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-lg bg-[#111111] shadow-2xs"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <span>{tab}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      isSelected ? 'text-neutral-400' : 'text-[#64748B]'
                    }`}
                  >
                    {count}
                  </span>
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Compact Rectangular Certificate Card Grid */}
        <motion.ul layout className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredCredentials.map((cred, index) => {
              const handleOpen = () => {
                if (!cred.certificateUrl) return;
                onOpenPdf({
                  id: cred.id,
                  title: cred.title,
                  url: cred.certificateUrl,
                  subtitle: cred.issuer,
                  credentialId: cred.credentialId,
                });
              };

              return (
                <motion.li
                  key={cred.id}
                  id={`cert-${cred.id}`}
                  layout
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: {
                      ...SNAPPY_SPRING,
                      delay: Math.min(index * 0.02, 0.16),
                      opacity: { duration: 0.16, delay: Math.min(index * 0.02, 0.16) },
                    },
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.96,
                    transition: { duration: 0.14, ease: 'easeOut' },
                  }}
                  transition={{ layout: { type: 'spring', stiffness: 450, damping: 34 } }}
                  className="scroll-mt-24"
                >
                  {cred.certificateUrl ? (
                    <motion.button
                      type="button"
                      onClick={handleOpen}
                      whileTap={{ scale: 0.98 }}
                      transition={SNAPPY_SPRING}
                      className="group flex h-full w-full cursor-pointer flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#111111]/35 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/15"
                    >
                      {/* Top Row: Monospace Category/Date + ArrowUpRight */}
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-mono text-[10px] tracking-wider uppercase">
                          <span className="font-medium text-[#0F766E]">{cred.category}</span>
                          {cred.date && (
                            <>
                              <span className="mx-1.5 text-[#CBD5E1]" aria-hidden="true">
                                ·
                              </span>
                              <span className="text-[#64748B]">{cred.date}</span>
                            </>
                          )}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#64748B] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111111]" />
                      </div>

                      {/* Body: Title & Issuer */}
                      <div className="mt-3">
                        <p className="text-[15px] leading-snug font-semibold text-[#111111]">
                          {cred.title}
                        </p>
                        <p className="mt-1.5 text-xs text-[#4B5563]">{cred.issuer}</p>
                      </div>
                    </motion.button>
                  ) : (
                    <div className="flex h-full flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-4">
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-mono text-[10px] tracking-wider uppercase">
                          <span className="font-medium text-[#0F766E]">{cred.category}</span>
                          {cred.date && (
                            <>
                              <span className="mx-1.5 text-[#CBD5E1]" aria-hidden="true">
                                ·
                              </span>
                              <span className="text-[#64748B]">{cred.date}</span>
                            </>
                          )}
                        </span>
                        <span className="font-mono text-[10px] text-[#64748B]">—</span>
                      </div>

                      <div className="mt-3">
                        <p className="text-[15px] leading-snug font-semibold text-[#111111]">
                          {cred.title}
                        </p>
                        <p className="mt-1.5 text-xs text-[#4B5563]">{cred.issuer}</p>
                      </div>
                    </div>
                  )}
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
