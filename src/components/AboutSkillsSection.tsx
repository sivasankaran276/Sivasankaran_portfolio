import { motion } from 'framer-motion';
import { ABOUT_CONTENT, TOOLS_USED } from '../data/portfolio';

const SNAPPY_SPRING = {
  type: 'spring' as const,
  stiffness: 450,
  damping: 32,
};

export function AboutSkillsSection() {
  return (
    <section id="about" className="border-b border-[#E5E7EB] bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Hairline Divider */}
        <div className="section-divider mb-14 lg:mb-16">
          <h2 className="shrink-0 font-mono text-[11px] font-semibold tracking-[0.24em] text-[#6B7280] uppercase">
            About
          </h2>
        </div>

        {/* Clean 2-Column Editorial Bio */}
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-12">
          {/* Left: Cleanly Framed Candid Photo */}
          <div className="md:col-span-4">
            <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F7F7F7]">
              <img
                src={ABOUT_CONTENT.candidImage}
                alt="Sivasankaran G"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-center"
              />
            </div>
          </div>

          {/* Right: Short Plainspoken 2-Paragraph Bio */}
          <div className="space-y-5 md:col-span-8">
            <div className="space-y-4 text-[15px] leading-relaxed text-[#374151]">
              {ABOUT_CONTENT.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <p className="border-t border-[#F0F1F3] pt-4 font-mono text-xs text-[#6B7280]">
              {ABOUT_CONTENT.educationLine}
            </p>
          </div>
        </div>

        {/* Structured Engineering Stack Architectural Spec Grid */}
        <div className="mt-16">
          <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#E5E7EB]">
            <div className="grid grid-cols-1 gap-px md:grid-cols-2">
              {TOOLS_USED.map((domain) => (
                <div key={domain.code} className="bg-white p-5 sm:p-6">
                  <h3 className="font-mono text-[11px] font-semibold tracking-widest text-[#6B7280] uppercase">
                    {domain.code} · {domain.title}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {domain.items.map((tool) => (
                      <li key={tool}>
                        <motion.span
                          whileTap={{ scale: 0.96 }}
                          transition={SNAPPY_SPRING}
                          className="inline-flex cursor-default select-none items-center rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1 font-mono text-xs text-[#111111] transition-colors duration-150 hover:border-[#111111]/40 hover:bg-white"
                        >
                          {tool}
                        </motion.span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
