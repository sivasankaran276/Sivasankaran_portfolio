import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectVisualBanner({ type }: { type: ProjectItem['diagramType'] }) {
  const patternId = `dot-grid-${type}`;

  return (
    <svg viewBox="0 0 400 250" className="h-full w-full" fill="none" aria-hidden="true">
      <defs>
        <pattern id={patternId} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1" fill="#E2E5E9" />
        </pattern>
      </defs>
      <rect width="400" height="250" fill="#FAFAFA" />
      <rect width="400" height="250" fill={`url(#${patternId})`} />

      {type === 'pump' && (
        <>
          {/* Top Telemetry Status Header */}
          <rect x="20" y="18" width="138" height="22" rx="11" fill="#FFFFFF" stroke="#E5E7EB" />
          <circle cx="33" cy="29" r="3.5" fill="#0F766E" />
          <text x="43" y="32.5" fill="#111111" fontSize="8.5" fontWeight="600" fontFamily="JetBrains Mono">
            TWIN · 98.4% HEALTH
          </text>
          <text x="380" y="32" textAnchor="end" fill="#6B7280" fontSize="8" fontFamily="JetBrains Mono">
            230V AC · 0.5 HP
          </text>

          {/* Left: AC Pump & Impeller Schematic Silhouette */}
          <g transform="translate(24 58)">
            <rect x="0" y="0" width="122" height="118" rx="10" fill="#FFFFFF" stroke="#E5E7EB" />
            {/* Pump Base & Stator Fins */}
            <rect x="16" y="42" width="52" height="40" rx="4" fill="#F9FAFB" stroke="#111111" strokeWidth="1.5" />
            <line x1="25" y1="50" x2="59" y2="50" stroke="#D1D5DB" strokeWidth="1.5" />
            <line x1="25" y1="58" x2="59" y2="58" stroke="#D1D5DB" strokeWidth="1.5" />
            <line x1="25" y1="66" x2="59" y2="66" stroke="#D1D5DB" strokeWidth="1.5" />
            <line x1="25" y1="74" x2="59" y2="74" stroke="#D1D5DB" strokeWidth="1.5" />
            {/* Shaft & Volute Casing */}
            <line x1="68" y1="62" x2="80" y2="62" stroke="#111111" strokeWidth="2.5" />
            <circle cx="94" cy="62" r="16" fill="#FFFFFF" stroke="#C26D3A" strokeWidth="1.7" />
            <circle cx="94" cy="62" r="5" stroke="#C26D3A" strokeWidth="1.4" />
            <path d="M94 46V32H106" stroke="#111111" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="12" y1="88" x2="108" y2="88" stroke="#E5E7EB" strokeWidth="1.5" />
            <text x="61" y="106" textAnchor="middle" fill="#6B7280" fontSize="7.5" fontFamily="JetBrains Mono">
              ESP32 EDGE NODE
            </text>
          </g>

          {/* Right: Live Vibration & Current Waveform Telemetry */}
          <g transform="translate(160 58)">
            <rect x="0" y="0" width="216" height="118" rx="10" fill="#FFFFFF" stroke="#E5E7EB" />
            <line x1="14" y1="36" x2="202" y2="36" stroke="#F3F4F6" strokeWidth="1" />
            <line x1="14" y1="64" x2="202" y2="64" stroke="#F3F4F6" strokeWidth="1" />
            <line x1="14" y1="92" x2="202" y2="92" stroke="#F3F4F6" strokeWidth="1" />
            {/* Legend */}
            <circle cx="20" cy="18" r="2.5" fill="#C26D3A" />
            <text x="27" y="21" fill="#4B5563" fontSize="7.5" fontFamily="JetBrains Mono">
              VIB (g)
            </text>
            <circle cx="80" cy="18" r="2.5" fill="#0F766E" />
            <text x="87" y="21" fill="#4B5563" fontSize="7.5" fontFamily="JetBrains Mono">
              RMS I (A)
            </text>
            <text x="200" y="21" textAnchor="end" fill="#0F766E" fontSize="7.5" fontWeight="600" fontFamily="JetBrains Mono">
              LIVE
            </text>
            {/* Copper Vibration Waveform */}
            <path
              d="M16 54 L30 50 L40 60 L52 44 L64 58 L76 48 L88 56 L100 39 L112 62 L124 46 L136 55 L148 49 L160 57 L172 45 L186 53 L200 50"
              stroke="#C26D3A"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Teal Current Trend Curve */}
            <path
              d="M16 92 C 42 90, 58 82, 84 84 C 110 86, 128 74, 156 78 C 176 80, 188 73, 200 74"
              stroke="#0F766E"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle cx="200" cy="74" r="3" fill="#0F766E" />
          </g>

          {/* Bottom Mini Sensor Badges */}
          {[
            { label: 'MPU6050', x: 24, accent: '#C26D3A' },
            { label: 'DS18B20', x: 115, accent: '#C26D3A' },
            { label: 'ZMPT101B', x: 206, accent: '#0F766E' },
            { label: 'WCS1700', x: 297, accent: '#0F766E' },
          ].map((sensor) => (
            <g key={sensor.label} transform={`translate(${sensor.x} 194)`}>
              <rect width="79" height="28" rx="6" fill="#FFFFFF" stroke="#E5E7EB" />
              <circle cx="12" cy="14" r="2.5" fill={sensor.accent} />
              <text x="21" y="17" fill="#111111" fontSize="8.2" fontWeight="500" fontFamily="JetBrains Mono">
                {sensor.label}
              </text>
            </g>
          ))}
        </>
      )}

      {type === 'trisync' && (
        <>
          {/* LabVIEW Virtual Instrument Window */}
          <rect x="24" y="22" width="352" height="206" rx="10" fill="#FFFFFF" stroke="#E5E7EB" />
          {/* Header Bar */}
          <path d="M24 32C24 26.477 28.477 22 34 22H366C371.523 22 376 26.477 376 32V52H24V32Z" fill="#F9FAFB" />
          <line x1="24" y1="52" x2="376" y2="52" stroke="#E5E7EB" />
          <circle cx="42" cy="37" r="3.5" fill="#C26D3A" />
          <circle cx="55" cy="37" r="3.5" fill="#0F766E" />
          <circle cx="68" cy="37" r="3.5" fill="#D1D5DB" />
          <text x="86" y="40" fill="#111111" fontSize="8.5" fontWeight="600" fontFamily="JetBrains Mono">
            TRISYNC_DAQ.VI
          </text>
          <rect x="278" y="28" width="84" height="18" rx="9" fill="#FFFFFF" stroke="#E5E7EB" />
          <circle cx="290" cy="37" r="2.8" fill="#0F766E" />
          <text x="298" y="40" fill="#0F766E" fontSize="7.5" fontWeight="600" fontFamily="JetBrains Mono">
            SYNC LOCK
          </text>

          {/* Left Channel Controls */}
          <g transform="translate(38 66)">
            {[
              { ch: 'CH1', val: '2.41 V', color: '#0F766E', y: 0 },
              { ch: 'CH2', val: '4.88 V', color: '#C26D3A', y: 46 },
              { ch: 'CH3', val: '1.16 V', color: '#18181B', y: 92 },
            ].map((item) => (
              <g key={item.ch} transform={`translate(0 ${item.y})`}>
                <rect width="74" height="38" rx="6" fill="#FAFAFA" stroke="#E5E7EB" />
                <rect x="8" y="11" width="3" height="16" rx="1.5" fill={item.color} />
                <text x="18" y="17" fill="#6B7280" fontSize="7" fontFamily="JetBrains Mono">
                  {item.ch}
                </text>
                <text x="18" y="29" fill="#111111" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono">
                  {item.val}
                </text>
              </g>
            ))}
          </g>

          {/* Multi-Channel Signal Plot */}
          <g transform="translate(124 66)">
            <rect width="236" height="130" rx="6" fill="#FAFAFA" stroke="#E5E7EB" />
            <line x1="12" y1="36" x2="224" y2="36" stroke="#EAECEF" strokeDasharray="3 3" />
            <line x1="12" y1="74" x2="224" y2="74" stroke="#EAECEF" strokeDasharray="3 3" />
            <line x1="12" y1="108" x2="224" y2="108" stroke="#EAECEF" strokeDasharray="3 3" />
            {/* CH1 Smooth Sine */}
            <path
              d="M14 36 Q 36 16, 58 36 T 102 36 T 146 36 T 190 36 L 222 36"
              stroke="#0F766E"
              strokeWidth="1.8"
            />
            {/* CH2 Impulse + Anomaly Peak */}
            <path
              d="M14 74 L 60 74 L 74 62 L 86 82 L 98 74 L 146 74 L 160 48 L 172 86 L 186 74 L 222 74"
              stroke="#C26D3A"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <circle cx="160" cy="48" r="6" stroke="#C26D3A" strokeWidth="1.4" fill="#C26D3A" fillOpacity="0.12" />
            <text x="170" y="51" fill="#C26D3A" fontSize="7.5" fontWeight="600" fontFamily="JetBrains Mono">
              PEAK Δ
            </text>
            {/* CH3 Baseline */}
            <path
              d="M14 108 L 48 106 L 82 110 L 122 105 L 162 109 L 222 106"
              stroke="#18181B"
              strokeWidth="1.5"
              strokeOpacity="0.7"
            />
            <text x="220" y="122" textAnchor="end" fill="#9CA3AF" fontSize="7" fontFamily="JetBrains Mono">
              1.2 kS/s · REAL-TIME
            </text>
          </g>
        </>
      )}

      {type === 'eyantra' && (
        <>
          {/* RViz / ROS 2 Top-Down Occupancy Frame */}
          <rect x="24" y="20" width="352" height="210" rx="10" fill="#FFFFFF" stroke="#E5E7EB" />
          {/* Subtle coordinate grid inside RViz viewport */}
          <path
            d="M24 72H376M24 125H376M24 178H376M94 20V230M164 20V230M234 20V230M304 20V230"
            stroke="#F3F4F6"
            strokeWidth="1"
          />
          {/* Obstacles */}
          <rect x="108" y="140" width="46" height="44" rx="5" fill="#F3F4F6" stroke="#D1D5DB" strokeWidth="1.3" />
          <rect x="246" y="48" width="52" height="36" rx="5" fill="#F3F4F6" stroke="#D1D5DB" strokeWidth="1.3" />
          <text x="131" y="165" textAnchor="middle" fill="#9CA3AF" fontSize="7" fontFamily="JetBrains Mono">
            OBS_01
          </text>
          <text x="272" y="69" textAnchor="middle" fill="#9CA3AF" fontSize="7" fontFamily="JetBrains Mono">
            OBS_02
          </text>

          {/* Translucent LiDAR Scan Arc */}
          <path
            d="M174 108 L234 74 A 68 68 0 0 1 234 142 Z"
            fill="#0F766E"
            fillOpacity="0.1"
            stroke="#0F766E"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          <line x1="174" y1="108" x2="238" y2="92" stroke="#0F766E" strokeOpacity="0.35" strokeDasharray="2 2" />
          <line x1="174" y1="108" x2="240" y2="124" stroke="#0F766E" strokeOpacity="0.35" strokeDasharray="2 2" />
          <circle cx="238" cy="92" r="2" fill="#0F766E" />
          <circle cx="240" cy="124" r="2" fill="#0F766E" />

          {/* Planned Bezier Trajectory */}
          <path
            d="M66 186 C 110 186, 118 108, 174 108 C 228 108, 250 162, 330 112"
            stroke="#0F766E"
            strokeWidth="2.1"
            strokeDasharray="6 4"
            strokeLinecap="round"
          />

          {/* Robot Footprint + TF Axes */}
          <g transform="translate(156 90)">
            <rect width="36" height="36" rx="7" fill="#FFFFFF" stroke="#111111" strokeWidth="1.8" />
            <circle cx="18" cy="18" r="6" stroke="#0F766E" strokeWidth="1.6" />
            {/* Heading vector */}
            <line x1="18" y1="18" x2="34" y2="18" stroke="#C26D3A" strokeWidth="2" strokeLinecap="round" />
            <line x1="18" y1="18" x2="18" y2="6" stroke="#0F766E" strokeWidth="1.5" strokeLinecap="round" />
          </g>

          {/* Start & Goal Waypoints */}
          <circle cx="66" cy="186" r="4.5" fill="#111111" />
          <circle cx="330" cy="112" r="9" stroke="#C26D3A" strokeWidth="1.6" fill="#C26D3A" fillOpacity="0.1" />
          <circle cx="330" cy="112" r="3" fill="#C26D3A" />

          {/* RViz Overlay Badges */}
          <rect x="38" y="34" width="128" height="22" rx="6" fill="#FAFAFA" stroke="#E5E7EB" />
          <text x="48" y="48" fill="#111111" fontSize="8" fontWeight="600" fontFamily="JetBrains Mono">
            ROS 2 · NAV2 / RVIZ
          </text>
          <text x="362" y="216" textAnchor="end" fill="#6B7280" fontSize="7.5" fontFamily="JetBrains Mono">
            /scan · /odom · /cmd_vel
          </text>
        </>
      )}

      {type === 'pid' && (
        <>
          {/* Left Panel: S-Curve Track & Robot Sensor Array */}
          <rect x="24" y="24" width="168" height="202" rx="10" fill="#FFFFFF" stroke="#E5E7EB" />
          <text x="38" y="44" fill="#6B7280" fontSize="7.5" fontWeight="600" fontFamily="JetBrains Mono">
            TRACK FOLLOWER
          </text>
          <path
            d="M54 198 C 54 150, 148 156, 148 112 C 148 72, 76 80, 108 56"
            stroke="#111111"
            strokeWidth="5"
            strokeLinecap="round"
            strokeOpacity="0.85"
          />
          {/* Robot + 5-IR Sensor Array */}
          <g transform="translate(128 96) rotate(-18)">
            <rect width="26" height="32" rx="5" fill="#FFFFFF" stroke="#C26D3A" strokeWidth="1.7" />
            <circle cx="5" cy="4" r="1.5" fill="#111111" />
            <circle cx="10" cy="4" r="1.5" fill="#C26D3A" />
            <circle cx="15" cy="4" r="1.5" fill="#C26D3A" />
            <circle cx="20" cy="4" r="1.5" fill="#111111" />
          </g>

          {/* Right Panel: Closed-Loop PID Step Response */}
          <rect x="206" y="24" width="170" height="202" rx="10" fill="#FFFFFF" stroke="#E5E7EB" />
          <text x="220" y="44" fill="#111111" fontSize="8" fontWeight="600" fontFamily="JetBrains Mono">
            PID RESPONSE · e(t) → 0
          </text>
          {/* Axes & Setpoint */}
          <line x1="222" y1="126" x2="360" y2="126" stroke="#D1D5DB" strokeDasharray="4 3" />
          <line x1="222" y1="68" x2="222" y2="190" stroke="#E5E7EB" strokeWidth="1.2" />
          <line x1="222" y1="190" x2="360" y2="190" stroke="#E5E7EB" strokeWidth="1.2" />
          {/* Damped PID Curve */}
          <path
            d="M222 184 C 242 74, 260 156, 286 116 C 306 134, 326 124, 360 126"
            stroke="#C26D3A"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="360" cy="126" r="3" fill="#0F766E" />
          <text x="224" y="210" fill="#6B7280" fontSize="7.5" fontFamily="JetBrains Mono">
            Kp · Ki · Kd PWM LOOP
          </text>
        </>
      )}
    </svg>
  );
}

function ProjectCard({
  project,
  onSelect,
  horizontal = false,
  isDimmed = false,
  onHoverStart,
  onHoverEnd,
}: {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  horizontal?: boolean;
  isDimmed?: boolean;
  onHoverStart?: () => void;
  onHoverEnd?: () => void;
}) {
  const accentColor =
    project.category === 'hardware'
      ? 'text-[#C26D3A]'
      : project.category === 'software'
        ? 'text-[#0F766E]'
        : 'text-[#111111]';

  return (
    <div
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className={`h-full transition-opacity duration-300 ${
        isDimmed ? 'md:opacity-[0.58]' : 'opacity-100'
      }`}
    >
      <motion.article
        layout
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="h-full"
      >
        <SpotlightCard
          onClick={() => onSelect(project)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelect(project);
            }
          }}
          className={`group flex h-full cursor-pointer rounded-xl border border-[#E5E7EB] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#111111] hover:shadow-xl hover:shadow-black/[0.06] focus:outline-none focus:ring-2 focus:ring-[#111111]/20 ${
            horizontal ? 'flex-col md:flex-row' : 'flex-col'
          }`}
        >
          {/* Bespoke 16:10 Technical Visual Banner */}
          <div
            className={`relative overflow-hidden bg-[#FAFAFA] ${
              horizontal
                ? 'aspect-[16/10] w-full shrink-0 border-b border-[#E5E7EB] md:aspect-auto md:w-[44%] md:border-r md:border-b-0'
                : 'aspect-[16/10] w-full border-b border-[#E5E7EB]'
            }`}
          >
            <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
              <ProjectVisualBanner type={project.diagramType} />
            </div>
            <span className="absolute top-3 right-3 rounded-md border border-[#E5E7EB] bg-white/95 px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider text-[#4B5563] shadow-2xs">
              {project.year}
            </span>
          </div>

          {/* Card Body */}
          <div className={`flex flex-1 flex-col justify-between ${horizontal ? 'p-6 sm:p-8' : 'p-6'}`}>
            <div>
              <p className={`font-mono text-[11px] font-medium tracking-wide ${accentColor}`}>
                {project.subtitle}
              </p>
              <h3 className="mt-1.5 text-xl font-bold tracking-[-0.02em] text-[#111111]">
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">{project.summary}</p>
            </div>

            <div className="mt-6 space-y-4">
              {/* Monospace Tech Stack Pills */}
              <div className="flex flex-wrap gap-1.5">
                {project.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#ECEEEF] bg-[#F7F7F7] px-2.5 py-0.5 font-mono text-[11px] text-[#4B5563]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Editorial Action Footer */}
              <div className="flex items-center justify-between border-t border-[#F0F1F3] pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#111111]">
                  <span>View Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#C26D3A] transition-transform duration-200 group-hover:translate-x-1" />
                </span>
                <span className="font-mono text-[10px] tracking-wider text-[#9CA3AF] uppercase">
                  {project.category}
                </span>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </motion.article>
    </div>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [showArchive, setShowArchive] = useState(false);
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const archiveProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="border-b border-[#E5E7EB] bg-[#F7F7F7] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Hairline Divider Header */}
        <div className="section-divider mb-12 lg:mb-14">
          <h2 className="shrink-0 font-mono text-[11px] font-semibold tracking-[0.24em] text-[#6B7280] uppercase">
            Some of my latest work
          </h2>
        </div>

        {/* 3 Featured Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
              isDimmed={hoveredProjectId !== null && hoveredProjectId !== project.id}
              onHoverStart={() => setHoveredProjectId(project.id)}
              onHoverEnd={() =>
                setHoveredProjectId((current) => (current === project.id ? null : current))
              }
            />
          ))}
        </div>

        {/* Expandable Archive */}
        {archiveProjects.length > 0 && (
          <>
            <AnimatePresence initial={false}>
              {showArchive && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  {archiveProjects.length === 1 ? (
                    <div className="mt-7">
                      <ProjectCard
                        project={archiveProjects[0]}
                        onSelect={onSelectProject}
                        horizontal
                        isDimmed={
                          hoveredProjectId !== null && hoveredProjectId !== archiveProjects[0].id
                        }
                        onHoverStart={() => setHoveredProjectId(archiveProjects[0].id)}
                        onHoverEnd={() =>
                          setHoveredProjectId((current) =>
                            current === archiveProjects[0].id ? null : current
                          )
                        }
                      />
                    </div>
                  ) : (
                    <div className="mt-7 grid grid-cols-1 gap-7 md:grid-cols-3">
                      {archiveProjects.map((project) => (
                        <ProjectCard
                          key={project.id}
                          project={project}
                          onSelect={onSelectProject}
                          isDimmed={hoveredProjectId !== null && hoveredProjectId !== project.id}
                          onHoverStart={() => setHoveredProjectId(project.id)}
                          onHoverEnd={() =>
                            setHoveredProjectId((current) =>
                              current === project.id ? null : current
                            )
                          }
                        />
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Toggle Button */}
            <div className="mt-12 flex justify-center">
              <button
                type="button"
                onClick={() => setShowArchive((prev) => !prev)}
                aria-expanded={showArchive}
                className="inline-flex items-center gap-2 rounded-lg border border-[#D1D5DB] bg-white px-6 py-2.5 font-mono text-xs font-medium tracking-[0.12em] text-[#111111] uppercase shadow-2xs transition-all duration-200 hover:border-[#111111] hover:bg-[#111111] hover:text-white"
              >
                <span>
                  {showArchive
                    ? 'Show Featured Only'
                    : `View All Projects (${PROJECTS.length})`}
                </span>
                {showArchive ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
