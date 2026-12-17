import { useState } from 'react';
import { CREDENTIALS, type CredentialCategory } from '../data/portfolio';
import type { PdfDocumentPreview } from './PdfPreviewModal';

type FilterTab = 'All' | CredentialCategory;

const FILTER_TABS: FilterTab[] = ['All', 'Internships', 'Awards & Programs', 'Community'];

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

        {/* Simple Text Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter credentials by category"
          className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#E5E7EB] pb-3"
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
                className={`relative pb-1 text-xs transition-colors duration-150 ${
                  isSelected
                    ? 'font-semibold text-[#111111]'
                    : 'font-normal text-[#6B7280] hover:text-[#111111]'
                }`}
              >
                <span>{tab}</span>
                <span className="ml-1.5 font-mono text-[10px] text-[#9CA3AF]">{count}</span>
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[13px] h-[1.5px] bg-[#111111]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Compact Minimalist Index List */}
        <ul className="divide-y divide-[#ECEEEF]">
          {filteredCredentials.map((cred) => (
            <li
              key={cred.id}
              id={`cert-${cred.id}`}
              className="grid scroll-mt-24 grid-cols-1 gap-1.5 py-4 transition-colors duration-150 hover:bg-[#FAFAFA] sm:grid-cols-12 sm:items-baseline sm:gap-4 sm:px-2"
            >
              {/* Date */}
              <span className="font-mono text-[11px] text-[#6B7280] sm:col-span-3">
                {cred.date ?? '—'}
              </span>

              {/* Title & Issuer */}
              <div className="min-w-0 sm:col-span-7">
                <p className="text-sm font-medium text-[#111111]">{cred.title}</p>
                <p className="mt-0.5 text-xs text-[#6B7280]">{cred.issuer}</p>
              </div>

              {/* Subtle View Link */}
              <div className="mt-1 sm:col-span-2 sm:mt-0 sm:text-right">
                {cred.certificateUrl ? (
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
                    className="font-mono text-xs text-[#4B5563] underline decoration-[#D1D5DB] underline-offset-4 transition-colors hover:text-[#111111] hover:decoration-[#111111]"
                  >
                    View
                  </button>
                ) : (
                  <span className="font-mono text-[11px] text-[#9CA3AF]">—</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
