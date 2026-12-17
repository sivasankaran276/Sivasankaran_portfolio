import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Briefcase, FileText, HeartHandshake, Image as ImageIcon } from 'lucide-react';
import { CREDENTIALS, type CredentialCategory } from '../data/portfolio';
import type { PdfDocumentPreview } from './PdfPreviewModal';

type FilterTab = 'All' | CredentialCategory;

const FILTER_TABS: FilterTab[] = ['All', 'Internships', 'Awards & Programs', 'Community'];

interface AchievementsSectionProps {
  onOpenPdf: (doc: PdfDocumentPreview) => void;
  highlightedId?: string | null;
}

function CategoryIcon({ category }: { category: CredentialCategory }) {
  if (category === 'Internships') {
    return <Briefcase className="h-4 w-4 text-[#C26D3A]" />;
  }
  if (category === 'Community') {
    return <HeartHandshake className="h-4 w-4 text-[#0F766E]" />;
  }
  return <Award className="h-4 w-4 text-[#C26D3A]" />;
}

export function AchievementsSection({ onOpenPdf, highlightedId }: AchievementsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');
  const [hoveredCredId, setHoveredCredId] = useState<string | null>(null);

  // Ensure a deep-linked credential from the proof strip is always visible
  useEffect(() => {
    if (highlightedId?.startsWith('cert-')) {
      setActiveFilter('All');
    }
  }, [highlightedId]);

  const filteredCredentials =
    activeFilter === 'All'
      ? CREDENTIALS
      : CREDENTIALS.filter((item) => item.category === activeFilter);

  return (
    <section id="certificates" className="border-b border-[#E5E7EB] bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Hairline Header */}
        <div className="section-divider mb-12">
          <h2 className="shrink-0 font-mono text-[11px] font-semibold tracking-[0.24em] text-[#6B7280] uppercase">
            Achievements &amp; Credentials
          </h2>
        </div>

        {/* Animated Sliding Filter Bar */}
        <div className="mb-12 flex justify-center">
          <div
            role="tablist"
            aria-label="Filter credentials by category"
            className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-[#E5E7EB] bg-[#F7F7F7] p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab;
              const count =
                tab === 'All'
                  ? CREDENTIALS.length
                  : CREDENTIALS.filter((c) => c.category === tab).length;

              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab)}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    isSelected ? 'text-white' : 'text-[#4B5563] hover:text-[#111111]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#111111] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                  <span
                    className={`relative z-10 font-mono text-[10px] ${
                      isSelected ? 'text-neutral-300' : 'text-[#9CA3AF]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Credentials Grid */}
        <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredCredentials.map((cred) => {
              const anchorId = `cert-${cred.id}`;
              const isFocused = highlightedId === anchorId;
              const isDimmed = hoveredCredId !== null && hoveredCredId !== cred.id;

              return (
                <motion.article
                  key={cred.id}
                  id={anchorId}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.24 }}
                  className="scroll-mt-24"
                >
                  <div
                    onMouseEnter={() => setHoveredCredId(cred.id)}
                    onMouseLeave={() =>
                      setHoveredCredId((current) => (current === cred.id ? null : current))
                    }
                    className={`group flex h-full flex-col justify-between rounded-xl border p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#111111] hover:bg-white hover:shadow-md hover:shadow-black/[0.05] ${
                      isFocused
                        ? 'border-[#C26D3A] bg-white ring-2 ring-[#C26D3A]/20'
                        : 'border-[#E5E7EB] bg-[#FAFAFA]'
                    } ${isDimmed ? 'md:opacity-[0.58]' : 'opacity-100'}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium text-[#4B5563]">
                          <CategoryIcon category={cred.category} />
                          <span>{cred.badge ?? cred.category}</span>
                        </span>
                        {cred.date && (
                          <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[10px] text-[#6B7280] ring-1 ring-[#ECEEEF]">
                            {cred.date}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3.5 text-[15px] font-bold leading-snug tracking-[-0.01em] text-[#111111]">
                        {cred.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#4B5563]">{cred.issuer}</p>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#6B7280]">
                        {cred.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#ECEEEF] pt-3.5">
                      {cred.credentialId ? (
                        <span className="truncate font-mono text-[10px] text-[#6B7280]">
                          ID: {cred.credentialId}
                        </span>
                      ) : (
                        <span className="font-mono text-[10px] text-[#9CA3AF]">{cred.category}</span>
                      )}

                      {cred.certificateUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            onOpenPdf({
                              title: cred.title,
                              url: cred.certificateUrl!,
                              subtitle: cred.issuer,
                              credentialId: cred.credentialId,
                            })
                          }
                          className="inline-flex items-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-xs font-semibold text-[#0F766E] transition-all duration-200 hover:border-[#E5E7EB] hover:bg-[#F7F7F7] hover:text-[#111111]"
                        >
                          {/\.(jpe?g|png|webp)$/i.test(cred.certificateUrl) ? (
                            <ImageIcon className="h-3.5 w-3.5" />
                          ) : (
                            <FileText className="h-3.5 w-3.5" />
                          )}
                          <span>View Certificate</span>
                        </button>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
