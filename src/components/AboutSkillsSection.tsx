import { motion } from 'framer-motion';
import { ABOUT_CONTENT, TOOLS_USED } from '../data/portfolio';

const SNAPPY_SPRING = {
  type: 'spring' as const,
  stiffness: 450,
  damping: 32,
};

export function AboutSkillsSection() {
  const educationMatch = ABOUT_CONTENT.educationLine.match(/^(.*?)(\s*\([^)]+\))$/);
  const educationAccent = educationMatch ? educationMatch[1] : ABOUT_CONTENT.educationLine;
  const educationYears = educationMatch ? educationMatch[2] : '';

  return (
    <section id="about" className="border-b border-[#E5E7EB] bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Hairline Divider */}
        <div className="section-divider mb-14 lg:mb-16">
          <h2 className="inline-flex shrink-0 items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.24em] text-[#B45A27] uppercase">
            <span className="h-[1.5px] w-5 bg-[#B45A27]/70" aria-hidden="true" />
            <span>About</span>
            <span className="h-[1.5px] w-5 bg-[#B45A27]/70" aria-hidden="true" />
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
            <div className="space-y-4 text-[15px] leading-relaxed text-[#4B5563]">
              {ABOUT_CONTENT.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <p className="border-t border-[#F0F1F3] pt-4 font-mono text-xs">
              <span className="font-medium text-[#0F766E]">{educationAccent}</span>
              {educationYears && <span className="text-[#64748B]">{educationYears}</span>}
            </p>
          </div>
        </div>

        {/* Structured Engineering Stack Architectural Spec Grid */}
        <div className="mt-16">
          <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#E5E7EB]">
            <div className="grid grid-cols-1 gap-px md:grid-cols-2">
              {TOOLS_USED.map((domain) => {
                const isHardwareDomain = domain.code === '01' || domain.code === '02';
                const indexColor = isHardwareDomain ? 'text-[#B45A27]' : 'text-[#0F766E]';

                return (
                  <div key={domain.code} className="bg-white p-5 sm:p-6">
                    <h3 className="flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-widest uppercase">
                      <span className={indexColor}>{domain.code}</span>
                      <span className="text-[#CBD5E1]" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[#111111]">{domain.title}</span>
                    </h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {domain.items.map((tool) => (
                        <li key={tool}>
                          <motion.span
                            whileTap={{ scale: 0.96 }}
                            transition={SNAPPY_SPRING}
                            className="inline-flex cursor-default select-none items-center rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1 font-mono text-xs text-[#4B5563] transition-colors duration-150 hover:border-[#111111]/40 hover:bg-white hover:text-[#111111]"
                          >
                            {tool}
                          </motion.span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
