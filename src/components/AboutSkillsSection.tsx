import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FileText, GraduationCap, Heart, MapPin, Sparkles } from 'lucide-react';
import {
  ABOUT_CONTENT,
  SKILL_DONUT,
  SKILL_GROUPS,
  type ProjectItem,
} from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';
import { GitHubPulseCard } from './GitHubPulseCard';
import { EngineeringWorkbench } from './EngineeringWorkbench';

type FocusSide = 'all' | 'hardware' | 'software';

interface AboutSkillsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onNavigateTarget: (targetId: string, section: 'experience' | 'certificates') => void;
  onOpenRecruiterView: () => void;
}

function ArchitecturalTick({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 flex h-3.5 w-3.5 items-center justify-center text-[#9CA3AF]/75 ${className}`}
    >
      <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none">
        <path d="M6 0.5V11.5M0.5 6H11.5" stroke="currentColor" strokeWidth="1" />
      </svg>
    </span>
  );
}

function formatIstParts(now: Date): { time: string; dateLabel: string } {
  try {
    const time = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(now);

    const dateLabel = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      day: '2-digit',
      month: 'short',
    }).format(now);

    return { time, dateLabel };
  } catch {
    return { time: '--:--:--', dateLabel: 'IST' };
  }
}

function LiveIstClockTile({ onOpenRecruiterView }: { onOpenRecruiterView: () => void }) {
  const [clock, setClock] = useState(() => formatIstParts(new Date()));

  useEffect(() => {
    const update = () => setClock(formatIstParts(new Date()));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <SpotlightCard className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-colors duration-300 hover:border-[#D1D5DB] sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#6B7280] uppercase">
          <MapPin className="h-3.5 w-3.5 text-[#C26D3A]" />
          <span>Puducherry, IN</span>
        </span>
        <span className="rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2 py-0.5 font-mono text-[10px] font-medium text-[#4B5563]">
          IST · UTC+5:30
        </span>
      </div>

      {/* Live Digital Clock Readout */}
      <div className="mt-4 flex items-baseline justify-between gap-2">
        <time
          dateTime={clock.time}
          aria-live="off"
          className="font-mono text-2xl font-semibold tracking-[-0.02em] text-[#111111] tabular-nums sm:text-[26px]"
        >
          {clock.time}
        </time>
        <span className="font-mono text-[11px] text-[#9CA3AF]">{clock.dateLabel}</span>
      </div>

      {/* Pulsing Availability Status + Quiet Recruiter Quick View Trigger */}
      <div className="mt-4 space-y-3 border-t border-[#F0F1F3] pt-3.5">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="font-mono text-[11px] font-medium text-[#374151]">
            Open to Roles · Class of &apos;27
          </span>
        </div>

        <button
          type="button"
          onClick={onOpenRecruiterView}
          className="group inline-flex w-full items-center justify-between rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] px-3 py-1.5 font-mono text-[11px] font-medium text-[#111111] transition-all duration-200 hover:border-[#111111] hover:bg-[#111111] hover:text-white"
        >
          <span className="inline-flex items-center gap-1.5">
            <FileText className="h-3.5 w-3.5 text-[#6B7280] transition-colors group-hover:text-white" />
            <span>Recruiter Quick View</span>
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#9CA3AF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
        </button>
      </div>
    </SpotlightCard>
  );
}

export function AboutSkillsSection({
  onSelectProject,
  onNavigateTarget,
  onOpenRecruiterView,
}: AboutSkillsSectionProps) {
  const [focusSide, setFocusSide] = useState<FocusSide>('all');

  const radius = 72;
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
    <section
      id="about"
      className="border-b border-[#E5E7EB] bg-[#F7F7F7] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Hairline Divider */}
        <div className="section-divider mb-12 lg:mb-14">
          <h2 className="shrink-0 font-mono text-[11px] font-semibold tracking-[0.24em] text-[#6B7280] uppercase">
            About &amp; Capabilities
          </h2>
        </div>

        {/* Architectural Bento Grid Frame with Ultra-Subtle + Hairline Corner Ticks */}
        <div className="relative">
          <ArchitecturalTick className="-top-2.5 -left-2.5" />
          <ArchitecturalTick className="-top-2.5 -right-2.5" />
          <ArchitecturalTick className="-bottom-2.5 -left-2.5" />
          <ArchitecturalTick className="-right-2.5 -bottom-2.5" />

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* CELL 1 (Wide): Bio & Candid Photo */}
            <SpotlightCard className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-colors duration-300 hover:border-[#D1D5DB] sm:p-7 lg:col-span-8">
              <div className="grid h-full grid-cols-1 items-center gap-6 sm:grid-cols-12">
                {/* Candid Portrait */}
                <div className="sm:col-span-4">
                  <div className="group relative overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F7F7F7]">
                    <img
                      src={ABOUT_CONTENT.candidImage}
                      alt="Sivasankaran G candid portrait"
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
                    <div className="absolute right-2.5 bottom-2.5 left-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-white/92 px-2.5 py-0.5 font-mono text-[9.5px] font-medium tracking-wide text-[#111111] shadow-xs backdrop-blur-xs">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C26D3A]" />
                        <span>PTU · EIE &apos;27</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Tight 3-Sentence Engineering Bio */}
                <div className="flex h-full flex-col justify-between sm:col-span-8">
                  <div>
                    <p className="font-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#C26D3A] uppercase">
                      Profile
                    </p>
                    <h3 className="mt-1.5 text-xl font-extrabold tracking-[-0.03em] text-[#111111] sm:text-2xl">
                      {ABOUT_CONTENT.headline}
                    </h3>
                    <div className="mt-3.5 space-y-2.5 text-[14px] leading-relaxed text-[#4B5563]">
                      {ABOUT_CONTENT.bio.map((sentence) => (
                        <p key={sentence}>{sentence}</p>
                      ))}
                    </div>
                  </div>

                  {/* Research Interests + Compact Beyond Engineering Footer */}
                  <div className="mt-5 space-y-3 border-t border-[#F0F1F3] pt-4">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="mr-1 font-mono text-[10px] tracking-wider text-[#9CA3AF] uppercase">
                        Focus:
                      </span>
                      {ABOUT_CONTENT.researchInterests.map((interest) => (
                        <span
                          key={interest}
                          className="rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[#111111]"
                        >
                          {interest}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px] text-[#6B7280]">
                      <span className="inline-flex items-center gap-1.5">
                        <Sparkles className="h-3 w-3 text-[#C26D3A]" />
                        <span>{ABOUT_CONTENT.beyondEngineering[0].title}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Heart className="h-3 w-3 text-[#0F766E]" />
                        <span>{ABOUT_CONTENT.beyondEngineering[1].title}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>

            {/* Right Column Stack: Live IST Clock + Academic Snapshot */}
            <div className="flex flex-col gap-4 lg:col-span-4">
              {/* CELL 2: Live Location & Status */}
              <LiveIstClockTile onOpenRecruiterView={onOpenRecruiterView} />

              {/* CELL 3: Academic Snapshot */}
              <SpotlightCard className="flex flex-1 flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-colors duration-300 hover:border-[#D1D5DB] sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#0F766E] uppercase">
                      <GraduationCap className="h-3.5 w-3.5" />
                      <span>Academic Snapshot</span>
                    </span>
                    <span className="font-mono text-[10.5px] font-medium text-[#6B7280]">
                      {ABOUT_CONTENT.education.shortProgram}
                    </span>
                  </div>

                  <h4 className="mt-3 text-base font-bold leading-snug tracking-[-0.02em] text-[#111111]">
                    {ABOUT_CONTENT.education.institution}
                  </h4>
                  <p className="mt-1 text-xs text-[#6B7280]">{ABOUT_CONTENT.education.degree}</p>
                </div>

                {/* Clean Typographic Stats Strip */}
                <div className="mt-5 grid grid-cols-2 divide-x divide-[#ECEEEF] rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] py-3">
                  <div className="px-3.5">
                    <p className="font-mono text-[9.5px] tracking-wider text-[#9CA3AF] uppercase">
                      CGPA
                    </p>
                    <p className="mt-0.5 font-mono text-base font-bold tracking-tight text-[#111111] tabular-nums">
                      {ABOUT_CONTENT.education.cgpa}
                    </p>
                  </div>
                  <div className="px-3.5">
                    <p className="font-mono text-[9.5px] tracking-wider text-[#9CA3AF] uppercase">
                      Standing
                    </p>
                    <p className="mt-0.5 font-mono text-base font-bold tracking-tight text-[#0F766E]">
                      {ABOUT_CONTENT.education.backlogs}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </div>

            {/* CELL 4: Live GitHub Pulse */}
            <div className="lg:col-span-6">
              <GitHubPulseCard />
            </div>

            {/* CELL 5: Integrated Hardware / <Software> SVG Donut & Discipline Split */}
            <SpotlightCard className="flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-colors duration-300 hover:border-[#D1D5DB] lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-extrabold tracking-[-0.03em] text-[#111111] sm:text-xl">
                    Part <span className="text-[#C26D3A]">hardware</span> / Part{' '}
                    <span className="font-mono font-semibold text-[#18181B]">
                      <span className="text-[#0F766E]">&lt;</span>software
                      <span className="text-[#0F766E]">&gt;</span>
                    </span>
                  </h3>
                  <p className="mt-0.5 text-xs text-[#6B7280]">
                    Hover or click a segment to inspect each discipline.
                  </p>
                </div>

                {/* Compact Legend Pills */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onMouseEnter={() => setFocusSide('hardware')}
                    onMouseLeave={() => setFocusSide('all')}
                    onClick={() =>
                      setFocusSide((prev) => (prev === 'hardware' ? 'all' : 'hardware'))
                    }
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium transition-all ${
                      focusSide === 'hardware'
                        ? 'border-[#C26D3A] bg-[#C26D3A]/8 text-[#111111]'
                        : 'border-[#E5E7EB] bg-[#FAFAFA] text-[#4B5563] hover:border-[#C26D3A]/60'
                    }`}
                  >
                    <span className="h-2 w-2 rounded-full bg-[#C26D3A]" />
                    <span>HW 50%</span>
                  </button>
                  <button
                    type="button"
                    onMouseEnter={() => setFocusSide('software')}
                    onMouseLeave={() => setFocusSide('all')}
                    onClick={() =>
                      setFocusSide((prev) => (prev === 'software' ? 'all' : 'software'))
                    }
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium transition-all ${
                      focusSide === 'software'
                        ? 'border-[#18181B] bg-[#18181B]/6 text-[#111111]'
                        : 'border-[#E5E7EB] bg-[#FAFAFA] text-[#4B5563] hover:border-[#18181B]/60'
                    }`}
                  >
                    <span className="h-2 w-2 rounded-full bg-[#18181B]" />
                    <span>SW 50%</span>
                  </button>
                </div>
              </div>

              {/* Donut + Compact 4-Track Proficiency Bars Side-by-Side */}
              <div className="mt-5 grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
                {/* Animated Interactive SVG Donut */}
                <div className="flex justify-center sm:col-span-5">
                  <div className="relative flex h-44 w-44 items-center justify-center">
                    <svg
                      viewBox="0 0 192 192"
                      className="h-full w-full -rotate-90"
                      role="img"
                      aria-label="50% Hardware and Instrumentation, 50% Software and Robotics donut chart"
                    >
                      <circle
                        cx="96"
                        cy="96"
                        r={radius}
                        fill="none"
                        stroke="#F1F3F5"
                        strokeWidth="20"
                      />

                      {/* Hardware 50% Arc — Warm Copper */}
                      <motion.circle
                        cx="96"
                        cy="96"
                        r={radius}
                        fill="none"
                        stroke="#C26D3A"
                        strokeLinecap="butt"
                        initial={{ strokeDasharray: `0 ${circumference}`, strokeDashoffset: 0 }}
                        whileInView={{ strokeDasharray: `${segmentLength} ${circumference}` }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        animate={{
                          strokeWidth: focusSide === 'hardware' ? 24 : 20,
                          opacity: focusSide === 'software' ? 0.28 : 1,
                        }}
                        onMouseEnter={() => setFocusSide('hardware')}
                        onMouseLeave={() => setFocusSide('all')}
                        onClick={() =>
                          setFocusSide((prev) => (prev === 'hardware' ? 'all' : 'hardware'))
                        }
                        className="cursor-pointer"
                      />

                      {/* Software 50% Arc — Deep Slate */}
                      <motion.circle
                        cx="96"
                        cy="96"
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
                          strokeWidth: focusSide === 'software' ? 24 : 20,
                          opacity: focusSide === 'hardware' ? 0.28 : 1,
                        }}
                        onMouseEnter={() => setFocusSide('software')}
                        onMouseLeave={() => setFocusSide('all')}
                        onClick={() =>
                          setFocusSide((prev) => (prev === 'software' ? 'all' : 'software'))
                        }
                        className="cursor-pointer"
                      />
                    </svg>

                    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
                      <span className="font-display text-lg font-extrabold tracking-[-0.03em] text-[#111111]">
                        {activeHeadline}
                      </span>
                      <span className="mt-0.5 font-mono text-[9.5px] leading-tight text-[#6B7280]">
                        {activeSub}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Compact Discipline Capability Bars */}
                <div className="space-y-3 sm:col-span-7">
                  {SKILL_GROUPS.map((group, idx) => {
                    const isDimmed = focusSide !== 'all' && focusSide !== group.side;
                    const barColor = group.side === 'hardware' ? 'bg-[#C26D3A]' : 'bg-[#18181B]';

                    return (
                      <div
                        key={group.id}
                        onMouseEnter={() => setFocusSide(group.side)}
                        onMouseLeave={() => setFocusSide('all')}
                        className={`cursor-default rounded-lg border border-transparent px-2 py-1.5 transition-all duration-200 hover:border-[#ECEEEF] hover:bg-[#FAFAFA] ${
                          isDimmed ? 'opacity-35' : 'opacity-100'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#111111]">
                            {group.category}
                          </span>
                          <span className="font-mono text-[11px] font-semibold text-[#4B5563] tabular-nums">
                            {group.proficiency}%
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#ECEEEF]">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${group.proficiency}%` }}
                            viewport={{ once: true, amount: 0.35 }}
                            transition={{
                              duration: 0.85,
                              delay: idx * 0.08,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className={`h-full rounded-full ${barColor}`}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#F0F1F3] pt-3 font-mono text-[10px] text-[#9CA3AF]">
                <span>{SKILL_DONUT.hardwareLabel}</span>
                <span>{SKILL_DONUT.softwareLabel}</span>
              </div>
            </SpotlightCard>

            {/* CELL 6 (Full-Width): Interactive Engineering Workbench */}
            <div className="lg:col-span-12">
              <EngineeringWorkbench
                onSelectProject={onSelectProject}
                onNavigateTarget={onNavigateTarget}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
