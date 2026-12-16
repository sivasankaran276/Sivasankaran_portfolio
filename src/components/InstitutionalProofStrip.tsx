import { Fragment } from 'react';
import { INSTITUTIONAL_PROOF, type InstitutionalProofItem } from '../data/portfolio';

interface InstitutionalProofStripProps {
  onSelectInstitution: (item: InstitutionalProofItem) => void;
}

export function InstitutionalProofStrip({ onSelectInstitution }: InstitutionalProofStripProps) {
  return (
    <section
      aria-label="Experience and training institutions"
      className="border-b border-[#E5E7EB] bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 sm:py-4.5 lg:px-8">
        <div className="flex flex-col items-center gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
          {/* Left Micro-Label */}
          <span className="shrink-0 font-mono text-[10px] font-medium tracking-[0.18em] text-[#9CA3AF] uppercase">
            Experience &amp; Training At
          </span>

          {/* Subtle vertical divider on desktop */}
          <span aria-hidden="true" className="hidden h-4 w-px shrink-0 bg-[#E5E7EB] lg:block" />

          {/* Monochrome Typographic Wordmarks */}
          <nav
            aria-label="Jump to institutional experience or credential"
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 lg:flex-1 lg:flex-nowrap lg:justify-between lg:gap-x-3"
          >
            {INSTITUTIONAL_PROOF.map((item, idx) => (
              <Fragment key={item.id}>
                <button
                  type="button"
                  onClick={() => onSelectInstitution(item)}
                  title={`Jump to ${item.fullName}`}
                  className="group relative inline-flex items-center whitespace-nowrap py-0.5 font-display text-[13px] font-semibold tracking-[0.02em] text-[#8E95A0] transition-colors duration-200 hover:text-[#111111] focus:text-[#111111] focus:outline-none sm:text-[13.5px]"
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 rounded-full bg-[#C26D3A] transition-transform duration-200 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />
                </button>
                {idx < INSTITUTIONAL_PROOF.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden h-3 w-px shrink-0 bg-[#E5E7EB] lg:inline-block"
                  />
                )}
              </Fragment>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
