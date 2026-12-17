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
          <h2 className="shrink-0 font-mono text-[11px] font-semibold tracking-[0.24em] text-[#6B7280] uppercase">
            Credentials &amp; Certificates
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
                      isSelected ? 'text-neutral-400' : 'text-[#9CA3AF]'
                    }`}
                  >
                    {count}
                  </span>
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Tactile Animated Certificate Index List */}
        <motion.ul layout className="space-y-2.5">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredCredentials.map((cred, index) => {
              const handleOpen = () => {
                if (!cred.certificateUrl) return;
                onOpenPdf({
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
                  initial={{ opacity: 0, y: 8, scale: 0.99 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: {
                      ...SNAPPY_SPRING,
                      delay: Math.min(index * 0.022, 0.16),
                      opacity: { duration: 0.16, delay: Math.min(index * 0.022, 0.16) },
                    },
                  }}
                  exit={{
                    opacity: 0,
                    y: -6,
                    scale: 0.98,
                    transition: { duration: 0.14, ease: 'easeOut' },
                  }}
                  transition={{ layout: { type: 'spring', stiffness: 450, damping: 34 } }}
                  className="scroll-mt-24"
                >
                  {cred.certificateUrl ? (
                    <motion.button
                      type="button"
                      onClick={handleOpen}
                      whileTap={{ scale: 0.985 }}
                      transition={SNAPPY_SPRING}
                      className="group grid w-full cursor-pointer grid-cols-1 items-center gap-2 rounded-xl border border-[#ECEEEF] bg-[#FAFAFA]/60 px-4 py-3.5 text-left transition-all duration-150 hover:border-[#111111]/40 hover:bg-white hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/15 sm:grid-cols-12 sm:gap-4"
                    >
                      {/* Date */}
                      <span className="font-mono text-[11px] text-[#6B7280] sm:col-span-3">
                        {cred.date ?? '—'}
                      </span>

                      {/* Title & Issuer */}
                      <div className="min-w-0 sm:col-span-7">
                        <p className="text-sm font-medium text-[#111111] transition-colors group-hover:text-[#111111]">
                          {cred.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#6B7280]">{cred.issuer}</p>
                      </div>

                      {/* Tactile View Pill */}
                      <div className="mt-1 flex sm:col-span-2 sm:mt-0 sm:justify-end">
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#E5E7EB] bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-[#4B5563] transition-all duration-150 group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-white">
                          <span>View</span>
                          <ArrowUpRight className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </motion.button>
                  ) : (
                    <div className="grid grid-cols-1 items-center gap-2 rounded-xl border border-[#ECEEEF] bg-[#FAFAFA]/40 px-4 py-3.5 sm:grid-cols-12 sm:gap-4">
                      <span className="font-mono text-[11px] text-[#6B7280] sm:col-span-3">
                        {cred.date ?? '—'}
                      </span>
                      <div className="min-w-0 sm:col-span-7">
                        <p className="text-sm font-medium text-[#111111]">{cred.title}</p>
                        <p className="mt-0.5 text-xs text-[#6B7280]">{cred.issuer}</p>
                      </div>
                      <div className="mt-1 sm:col-span-2 sm:mt-0 sm:text-right">
                        <span className="font-mono text-[11px] text-[#9CA3AF]">—</span>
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
