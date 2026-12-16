import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Heart, Sparkles } from 'lucide-react';
import { ABOUT_CONTENT, AVAILABILITY_STATUS, SKILL_DONUT, SKILL_GROUPS } from '../data/portfolio';

type FocusSide = 'all' | 'hardware' | 'software';

export function AboutSkillsSection() {
  const [focusSide, setFocusSide] = useState<FocusSide>('all');

  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  const segmentLength = circumference / 2 - 5;

  const activeHeadline =
    focusSide === 'hardware'
      ? '50% Hardware'
      : focusSide === 'software'
        ? '50% Software'
        : '50 / 50';

  const activeSub =
    focusSide === 'hardware'
      ? SKILL_DONUT.hardwareLabel
      : focusSide === 'software'
        ? SKILL_DONUT.softwareLabel
        : 'Dual-Discipline Split';

  return (
    <section id="about" className="border-b border-[#E5E7EB] bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Hairline Divider */}
        <div className="section-divider mb-14 lg:mb-16">
          <h2 className="shrink-0 font-mono text-[11px] font-semibold tracking-[0.24em] text-[#6B7280] uppercase">
            About &amp; Capabilities
          </h2>
        </div>

        {/* Part Hardware / Part <Software> Split */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Scroll-Animated Interactive SVG Donut */}
          <div className="flex flex-col items-center lg:col-span-5">
            <div className="mb-6 text-center">
              <h3 className="text-2xl font-extrabold tracking-[-0.03em] text-[#111111] sm:text-3xl">
                Part <span className="text-[#C26D3A]">hardware</span> / Part{' '}
                <span className="font-mono font-semibold text-[#18181B]">
                  <span className="text-[#0F766E]">&lt;</span>software
                  <span className="text-[#0F766E]">&gt;</span>
                </span>
              </h3>
              <p className="mt-2 text-sm text-[#4B5563]">
                Hover or select a segment to highlight each discipline.
              </p>
            </div>

            <div className="relative flex h-60 w-60 items-center justify-center">
              <svg
                viewBox="0 0 210 210"
                className="h-full w-full -rotate-90"
                role="img"
                aria-label="50% Hardware and Instrumentation, 50% Software and Robotics donut chart"
              >
                {/* Clean Base Track */}
                <circle
                  cx="105"
                  cy="105"
                  r={radius}
                  fill="none"
                  stroke="#F1F3F5"
                  strokeWidth="22"
                />

                {/* Hardware 50% Arc — Warm Copper (#C26D3A) */}
                <motion.circle
                  cx="105"
                  cy="105"
                  r={radius}
                  fill="none"
                  stroke="#C26D3A"
                  strokeLinecap="butt"
                  initial={{ strokeDasharray: `0 ${circumference}`, strokeDashoffset: 0 }}
                  whileInView={{ strokeDasharray: `${segmentLength} ${circumference}` }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  animate={{
                    strokeWidth: focusSide === 'hardware' ? 27 : 22,
                    opacity: focusSide === 'software' ? 0.28 : 1,
                  }}
                  onMouseEnter={() => setFocusSide('hardware')}
                  onMouseLeave={() => setFocusSide('all')}
                  onClick={() => setFocusSide((prev) => (prev === 'hardware' ? 'all' : 'hardware'))}
                  className="cursor-pointer"
                />

                {/* Software 50% Arc — Deep Slate (#18181B) */}
                <motion.circle
                  cx="105"
                  cy="105"
                  r={radius}
                  fill="none"
                  stroke="#18181B"
                  strokeLinecap="butt"
                  initial={{
                    strokeDasharray: `0 ${circumference}`,
                    strokeDashoffset: -(circumference / 2),
                  }}
                  whileInView={{
                    strokeDasharray: `${segmentLength} ${circumference}`,
                    strokeDashoffset: -(circumference / 2),
                  }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  animate={{
                    strokeWidth: focusSide === 'software' ? 27 : 22,
                    opacity: focusSide === 'hardware' ? 0.28 : 1,
                  }}
                  onMouseEnter={() => setFocusSide('software')}
                  onMouseLeave={() => setFocusSide('all')}
                  onClick={() => setFocusSide((prev) => (prev === 'software' ? 'all' : 'software'))}
                  className="cursor-pointer"
                />
              </svg>

              {/* Center Readout */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-7 text-center">
                <span className="font-display text-xl font-extrabold tracking-[-0.03em] text-[#111111]">
                  {activeHeadline}
                </span>
                <span className="mt-1 font-mono text-[10px] leading-snug tracking-wide text-[#6B7280]">
                  {activeSub}
                </span>
              </div>
            </div>

            {/* Interactive Legend */}
            <div className="mt-6 flex flex-wrap justify-center gap-2.5">
              <button
                type="button"
                onMouseEnter={() => setFocusSide('hardware')}
                onMouseLeave={() => setFocusSide('all')}
                onClick={() => setFocusSide((prev) => (prev === 'hardware' ? 'all' : 'hardware'))}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                  focusSide === 'hardware'
                    ? 'border-[#C26D3A] bg-[#C26D3A]/8 text-[#111111] shadow-2xs'
                    : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#C26D3A]/60'
                }`}
              >
                <span className="h-2.5 w-2.5 rounded-full bg-[#C26D3A]" />
                <span>50% {SKILL_DONUT.hardwareLabel}</span>
              </button>
              <button
                type="button"
                onMouseEnter={() => setFocusSide('software')}
                onMouseLeave={() => setFocusSide('all')}
                onClick={() => setFocusSide((prev) => (prev === 'software' ? 'all' : 'software'))}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                  focusSide === 'software'
                    ? 'border-[#18181B] bg-[#18181B]/6 text-[#111111] shadow-2xs'
                    : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#18181B]/60'
                }`}
              >
                <span className="h-2.5 w-2.5 rounded-full bg-[#18181B]" />
                <span>50% {SKILL_DONUT.softwareLabel}</span>
              </button>
            </div>
          </div>

          {/* Right: Polished Horizontal Skill Breakdown Bars */}
          <div className="space-y-4 lg:col-span-7">
            {SKILL_GROUPS.map((group, idx) => {
              const isHighlighted = focusSide === group.side;
              const isDimmed = focusSide !== 'all' && focusSide !== group.side;
              const barColor = group.side === 'hardware' ? 'bg-[#C26D3A]' : 'bg-[#18181B]';
              const badgeStyle =
                group.side === 'hardware'
                  ? 'border-[#C26D3A]/25 bg-[#C26D3A]/8 text-[#C26D3A]'
                  : 'border-[#E5E7EB] bg-white text-[#0F766E]';

              return (
                <div
                  key={group.id}
                  onMouseEnter={() => setFocusSide(group.side)}
                  onMouseLeave={() => setFocusSide('all')}
                  className={`rounded-xl border p-5 transition-all duration-200 ${
                    isHighlighted
                      ? 'border-[#D1D5DB] bg-white shadow-md shadow-black/[0.04]'
                      : 'border-[#E5E7EB] bg-[#FAFAFA]'
                  } ${isDimmed ? 'opacity-35' : 'opacity-100'}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <h4 className="text-[15px] font-bold tracking-[-0.01em] text-[#111111]">
                        {group.category}
                      </h4>
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${badgeStyle}`}
                      >
                        {group.side === 'hardware' ? 'hardware' : '<software>'}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#4B5563]">
                      {group.proficiency}%
                    </span>
                  </div>

                  {/* Crisp Rounded Progress Track */}
                  <div className="mt-3.5 h-2.5 w-full overflow-hidden rounded-full bg-[#ECEEEF]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${group.proficiency}%` }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{
                        duration: 0.85,
                        delay: idx * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`h-full rounded-full ${barColor}`}
                    />
                  </div>

                  {/* Skill Chips */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[#E5E7EB] bg-white px-2.5 py-0.5 font-mono text-[11px] text-[#4B5563]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Editorial About Strip */}
        <div className="mt-20 border-t border-[#E5E7EB] pt-16 lg:mt-24 lg:pt-20">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Candid Portrait Card with Floating Metadata Tag */}
            <div className="lg:col-span-4">
              <div className="group relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F7F7F7] shadow-lg shadow-black/[0.07]">
                <img
                  src={ABOUT_CONTENT.candidImage}
                  alt="Sivasankaran G candid portrait"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/45 via-black/15 to-transparent" />
                <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/92 px-3 py-1 font-mono text-[10px] font-medium tracking-wide text-[#111111] shadow-sm backdrop-blur-xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C26D3A]" />
                    <span>Puducherry, India · B.Tech EIE &apos;27</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Bio + Education + Research + Beyond Engineering */}
            <div className="space-y-8 lg:col-span-8">
              <div>
                <h3 className="text-2xl font-extrabold tracking-[-0.03em] text-[#111111] sm:text-3xl">
                  {ABOUT_CONTENT.headline}
                </h3>
                <div className="mt-4 space-y-3.5 text-[15px] leading-relaxed text-[#4B5563]">
                  {ABOUT_CONTENT.bio.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Education & Research Row */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Education Card */}
                <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-5">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#C26D3A] uppercase">
                    <GraduationCap className="h-4 w-4" />
                    <span>Education</span>
                  </div>
                  <h4 className="mt-2.5 text-[15px] font-bold text-[#111111]">
                    {ABOUT_CONTENT.education.degree}
                  </h4>
                  <p className="mt-1 text-sm text-[#4B5563]">
                    {ABOUT_CONTENT.education.institution}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E7EB] pt-3 font-mono text-xs text-[#4B5563]">
                    <span>{ABOUT_CONTENT.education.period}</span>
                    <span className="rounded-md bg-white px-2 py-0.5 font-semibold text-[#111111] ring-1 ring-[#E5E7EB]">
                      CGPA: {ABOUT_CONTENT.education.cgpa}
                    </span>
                  </div>
                </div>

                {/* Research Interests Card */}
                <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-5">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#0F766E] uppercase">
                    <BookOpen className="h-4 w-4" />
                    <span>Research Interests</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    Core focus areas across hardware architecture and intelligent software control:
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {ABOUT_CONTENT.researchInterests.map((interest) => (
                      <span
                        key={interest}
                        className="rounded-md border border-[#E5E7EB] bg-white px-3 py-1 text-xs font-semibold text-[#111111]"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Subtle Availability Status Pill near Education */}
              <div className="flex items-center">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-1.5">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  <span className="font-mono text-[11px] font-medium text-[#4B5563]">
                    {AVAILABILITY_STATUS}
                  </span>
                </div>
              </div>

              {/* Beyond Engineering */}
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#6B7280] uppercase">
                  <Sparkles className="h-3.5 w-3.5 text-[#C26D3A]" />
                  <span>Beyond Engineering</span>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {ABOUT_CONTENT.beyondEngineering.map((item, idx) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-3.5 rounded-lg border border-[#F0F1F3] bg-[#F7F7F7] p-4"
                    >
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#111111] ring-1 ring-[#E5E7EB]">
                        {idx === 0 ? (
                          <Sparkles className="h-3.5 w-3.5 text-[#C26D3A]" />
                        ) : (
                          <Heart className="h-3.5 w-3.5 text-[#0F766E]" />
                        )}
                      </span>
                      <div>
                        <h5 className="text-sm font-bold text-[#111111]">{item.title}</h5>
                        <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
