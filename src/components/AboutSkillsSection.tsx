import { ABOUT_CONTENT, TOOLS_USED } from '../data/portfolio';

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

        {/* Flat 2-Column Monospace Tools List */}
        <div className="mt-16 border-t border-[#E5E7EB] pt-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
            {TOOLS_USED.map((group) => (
              <div key={group.title}>
                <h3 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#6B7280] uppercase">
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[13px] text-[#111111]">
                  {group.items.map((tool) => (
                    <li key={tool} className="text-[#374151]">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
