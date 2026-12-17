import { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Radio } from 'lucide-react';

type RfTopology = 'single' | 'array';

interface TopologySpec {
  id: RfTopology;
  label: string;
  accent: string;
  resonantFreq: string;
  minS11: string;
  vswr: string;
  peakGain: string;
  beamwidth: string;
}

const TOPOLOGIES: Record<RfTopology, TopologySpec> = {
  single: {
    id: 'single',
    label: 'Single Patch (5.8 GHz)',
    accent: '#C26D3A',
    resonantFreq: '5.80 GHz',
    minS11: '-18.4 dB',
    vswr: '1.27',
    peakGain: '6.8 dBi',
    beamwidth: '78°',
  },
  array: {
    id: 'array',
    label: '2×2 Planar Array (5.8 GHz)',
    accent: '#0F766E',
    resonantFreq: '5.80 GHz',
    minS11: '-26.2 dB',
    vswr: '1.10',
    peakGain: '12.1 dBi',
    beamwidth: '38°',
  },
};

// S11 Plot geometry
const S11_W = 340;
const S11_H = 220;
const S11_PAD = { top: 20, right: 18, bottom: 34, left: 42 };
const F_MIN = 5.0;
const F_MAX = 6.6;
const DB_MIN = -30;
const DB_MAX = 0;
const S11_SAMPLES = 81; // 0.02 GHz step

// Polar Plot geometry
const POLAR_SIZE = 240;
const POLAR_CX = POLAR_SIZE / 2;
const POLAR_CY = POLAR_SIZE / 2;
const POLAR_R = 88;
const POLAR_SAMPLES = 180; // 2 deg step

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function evaluateS11(freqGHz: number, mode: RfTopology): number {
  const df = freqGHz - 5.8;
  if (mode === 'single') {
    const shape =
      0.65 * (1 / (1 + (df / 0.088) ** 2)) + 0.35 * Math.exp(-((df / 0.115) ** 2));
    return clamp(-(0.9 + 17.5 * shape), DB_MIN, DB_MAX);
  }
  const main =
    0.62 * (1 / (1 + (df / 0.094) ** 2)) + 0.38 * Math.exp(-((df / 0.125) ** 2));
  const shoulder =
    0.85 *
    Math.exp(-(((Math.abs(df) - 0.34) / 0.13) ** 2)) *
    (1 - Math.exp(-((df / 0.14) ** 2)));
  return clamp(-(1.4 + 24.8 * main + shoulder), DB_MIN, DB_MAX);
}

function freqToX(freq: number): number {
  const innerW = S11_W - S11_PAD.left - S11_PAD.right;
  return S11_PAD.left + ((freq - F_MIN) / (F_MAX - F_MIN)) * innerW;
}

function dbToY(db: number): number {
  const innerH = S11_H - S11_PAD.top - S11_PAD.bottom;
  return S11_PAD.top + ((DB_MAX - db) / (DB_MAX - DB_MIN)) * innerH;
}

function buildS11Path(mode: RfTopology): string {
  const pts: string[] = [];
  for (let i = 0; i < S11_SAMPLES; i++) {
    const f = F_MIN + (i / (S11_SAMPLES - 1)) * (F_MAX - F_MIN);
    const db = evaluateS11(f, mode);
    const x = freqToX(f).toFixed(2);
    const y = dbToY(db).toFixed(2);
    pts.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`);
  }
  return pts.join(' ');
}

function evaluatePolarDb(angleDeg: number, mode: RfTopology): number {
  // Normalize angle to [-180, 180], 0 deg is broadside zenith (top)
  let a = ((angleDeg + 180) % 360 + 360) % 360 - 180;
  const absDeg = Math.abs(a);
  const rad = (absDeg * Math.PI) / 180;

  if (mode === 'single') {
    if (absDeg <= 90) {
      // Broad main lobe calibrated for 78° HPBW (-3 dB at ±39°)
      const cosVal = Math.max(0.001, Math.cos(rad));
      const eMag = Math.pow(cosVal, 1.375);
      const db = 20 * Math.log10(eMag);
      return clamp(Math.max(db, -21.5), -30, 0);
    }
    // Realistic subtle ground-plane back-lobe peaking around -18 dB at 180°
    const backRad = ((180 - absDeg) * Math.PI) / 180;
    const backDb = -18.2 - 5.2 * (1 - Math.cos(backRad));
    return clamp(backDb, -30, 0);
  }

  // 2x2 Planar Array: sharper 38° HPBW (-3 dB at ±19°) + realistic side lobes (~ -13.7 dB at ±66°)
  if (absDeg <= 90) {
    const elem = Math.pow(Math.max(0.001, Math.cos(rad)), 0.9);
    const af = Math.abs(Math.cos(2.25 * Math.sin(rad)));
    const combined = elem * af;
    const db = 20 * Math.log10(Math.max(combined, 0.025));
    return clamp(db, -30, 0);
  }

  // Suppressed array back-lobe (~ -22 dB at 180°)
  const backRad = ((180 - absDeg) * Math.PI) / 180;
  const backDb = -22.2 - 6.0 * (1 - Math.cos(backRad));
  return clamp(backDb, -30, 0);
}

function buildPolarPath(mode: RfTopology): string {
  const cmds: string[] = [];
  for (let i = 0; i < POLAR_SAMPLES; i++) {
    const deg = (i / POLAR_SAMPLES) * 360;
    const db = evaluatePolarDb(deg, mode);
    const normR = clamp((db + 30) / 30, 0.04, 1) * POLAR_R;
    // 0 deg at top (-90 deg SVG polar)
    const svgRad = ((deg - 90) * Math.PI) / 180;
    const x = (POLAR_CX + normR * Math.cos(svgRad)).toFixed(2);
    const y = (POLAR_CY + normR * Math.sin(svgRad)).toFixed(2);
    cmds.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`);
  }
  cmds.push('Z');
  return cmds.join(' ');
}

export function RfAntennaPlotter() {
  const [mode, setMode] = useState<RfTopology>('single');
  const [hoverFreq, setHoverFreq] = useState<number | null>(null);
  const s11SvgRef = useRef<SVGSVGElement | null>(null);

  const spec = TOPOLOGIES[mode];
  const otherMode: RfTopology = mode === 'single' ? 'array' : 'single';

  const s11SinglePath = useMemo(() => buildS11Path('single'), []);
  const s11ArrayPath = useMemo(() => buildS11Path('array'), []);
  const polarSinglePath = useMemo(() => buildPolarPath('single'), []);
  const polarArrayPath = useMemo(() => buildPolarPath('array'), []);

  const activeS11Path = mode === 'single' ? s11SinglePath : s11ArrayPath;
  const ghostS11Path = mode === 'single' ? s11ArrayPath : s11SinglePath;
  const activePolarPath = mode === 'single' ? polarSinglePath : polarArrayPath;
  const ghostPolarPath = mode === 'single' ? polarArrayPath : polarSinglePath;

  const inspectFreq = hoverFreq ?? 5.8;
  const inspectS11 = evaluateS11(inspectFreq, mode);
  const markerX = freqToX(inspectFreq);
  const markerY = dbToY(inspectS11);

  const handleS11PointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const svg = s11SvgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (rect.width === 0) return;

    const svgX = ((e.clientX - rect.left) / rect.width) * S11_W;
    const innerW = S11_W - S11_PAD.left - S11_PAD.right;
    const norm = clamp((svgX - S11_PAD.left) / innerW, 0, 1);
    const freq = F_MIN + norm * (F_MAX - F_MIN);
    setHoverFreq(Math.round(freq * 100) / 100);
  };

  const matchLineY = dbToY(-10);

  return (
    <div className="mt-5 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-4 sm:p-5">
      {/* Header Row + Framer Motion Sliding Pill Switcher */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <Radio
              className="h-3.5 w-3.5 transition-colors duration-200"
              style={{ color: spec.accent }}
            />
            <span className="font-mono text-[10.5px] font-semibold tracking-[0.16em] text-[#111111] uppercase">
              RF Microstrip Patch vs. Array Benchmark
            </span>
          </div>
          <p className="mt-0.5 font-mono text-[10px] text-[#6B7280]">
            Simulated Benchmark · FR-4 / Rogers Microstrip Topology
          </p>
        </div>

        {/* Mode Switcher Pill */}
        <div
          role="tablist"
          aria-label="Microstrip antenna topology"
          className="inline-flex self-start rounded-full border border-[#E5E7EB] bg-white p-1 sm:self-auto"
        >
          {(['single', 'array'] as RfTopology[]).map((tabId) => {
            const isSelected = mode === tabId;
            return (
              <button
                key={tabId}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setMode(tabId)}
                className={`relative rounded-full px-3 py-1 font-mono text-[10.5px] font-medium transition-colors duration-200 ${
                  isSelected ? 'text-white' : 'text-[#4B5563] hover:text-[#111111]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="rfTopologyPill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full shadow-2xs"
                    style={{ backgroundColor: TOPOLOGIES[tabId].accent }}
                  />
                )}
                <span className="relative z-10">{TOPOLOGIES[tabId].label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Synchronized Side-by-Side SVG Plots */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Plot 1: Return Loss (S11 in dB vs Frequency 5.0–6.6 GHz) */}
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-3.5 lg:col-span-7">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#4B5563] uppercase">
              Return Loss · S11 (dB)
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#111111] tabular-nums">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: spec.accent }}
              />
              <span>{inspectFreq.toFixed(2)} GHz</span>
              <span className="text-[#9CA3AF]">·</span>
              <span style={{ color: spec.accent }}>{inspectS11.toFixed(1)} dB</span>
            </span>
          </div>

          <svg
            ref={s11SvgRef}
            viewBox={`0 0 ${S11_W} ${S11_H}`}
            onPointerMove={handleS11PointerMove}
            onPointerLeave={() => setHoverFreq(null)}
            role="img"
            aria-label={`Return loss S11 plot for ${spec.label} from 5.0 to 6.6 GHz`}
            className="block h-auto w-full cursor-crosshair select-none"
          >
            {/* Horizontal dB Gridlines */}
            {[0, -10, -20, -30].map((db) => {
              const y = dbToY(db);
              return (
                <g key={db}>
                  <line
                    x1={S11_PAD.left}
                    y1={y}
                    x2={S11_W - S11_PAD.right}
                    y2={y}
                    stroke={db === 0 || db === -30 ? '#E5E7EB' : '#F1F3F5'}
                    strokeWidth="1"
                  />
                  <text
                    x={S11_PAD.left - 7}
                    y={y + 3}
                    textAnchor="end"
                    fill="#6B7280"
                    fontSize="8.5"
                    fontFamily="JetBrains Mono"
                  >
                    {db}
                  </text>
                </g>
              );
            })}

            {/* Vertical Frequency Gridlines */}
            {[5.0, 5.4, 5.8, 6.2, 6.6].map((freq) => {
              const x = freqToX(freq);
              return (
                <g key={freq}>
                  <line
                    x1={x}
                    y1={S11_PAD.top}
                    x2={x}
                    y2={S11_H - S11_PAD.bottom}
                    stroke={freq === 5.8 ? '#E5E7EB' : '#F3F4F6'}
                    strokeDasharray={freq === 5.8 ? '2 3' : undefined}
                    strokeWidth="1"
                  />
                  <text
                    x={x}
                    y={S11_H - S11_PAD.bottom + 14}
                    textAnchor="middle"
                    fill={freq === 5.8 ? '#111111' : '#6B7280'}
                    fontWeight={freq === 5.8 ? '600' : '400'}
                    fontSize="8.5"
                    fontFamily="JetBrains Mono"
                  >
                    {freq.toFixed(1)}
                  </text>
                </g>
              );
            })}

            {/* Axis Labels */}
            <text
              x={(S11_PAD.left + S11_W - S11_PAD.right) / 2}
              y={S11_H - 5}
              textAnchor="middle"
              fill="#9CA3AF"
              fontSize="8"
              fontFamily="JetBrains Mono"
            >
              FREQUENCY (GHz)
            </text>
            <text
              x="12"
              y={(S11_PAD.top + S11_H - S11_PAD.bottom) / 2}
              textAnchor="middle"
              fill="#9CA3AF"
              fontSize="8"
              fontFamily="JetBrains Mono"
              transform={`rotate(-90 12 ${(S11_PAD.top + S11_H - S11_PAD.bottom) / 2})`}
            >
              S11 (dB)
            </text>

            {/* Dashed -10 dB Impedance Matching Reference Line */}
            <line
              x1={S11_PAD.left}
              y1={matchLineY}
              x2={S11_W - S11_PAD.right}
              y2={matchLineY}
              stroke="#111111"
              strokeOpacity="0.32"
              strokeWidth="1.1"
              strokeDasharray="4 3"
            />
            <text
              x={S11_W - S11_PAD.right - 2}
              y={matchLineY - 4}
              textAnchor="end"
              fill="#6B7280"
              fontSize="7.5"
              fontWeight="600"
              fontFamily="JetBrains Mono"
            >
              -10 dB MATCH
            </text>

            {/* Faint Ghost Comparison Trace (Inactive Mode) */}
            <path
              d={ghostS11Path}
              fill="none"
              stroke={TOPOLOGIES[otherMode].accent}
              strokeOpacity="0.22"
              strokeWidth="1.3"
              strokeDasharray="3 3"
            />

            {/* Animated Active S11 Trace */}
            <motion.path
              initial={false}
              animate={{ d: activeS11Path, stroke: spec.accent }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              fill="none"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Interactive Hover Crosshair + Active Point Marker */}
            <line
              x1={markerX}
              y1={S11_PAD.top}
              x2={markerX}
              y2={S11_H - S11_PAD.bottom}
              stroke="#111111"
              strokeOpacity={hoverFreq !== null ? 0.35 : 0.16}
              strokeWidth="1"
              strokeDasharray="2 2"
            />
            <line
              x1={S11_PAD.left}
              y1={markerY}
              x2={S11_W - S11_PAD.right}
              y2={markerY}
              stroke="#111111"
              strokeOpacity={hoverFreq !== null ? 0.28 : 0.12}
              strokeWidth="1"
              strokeDasharray="2 2"
            />
            <circle
              cx={markerX}
              cy={markerY}
              r="5.5"
              fill={spec.accent}
              fillOpacity="0.18"
            />
            <circle
              cx={markerX}
              cy={markerY}
              r="3"
              fill={spec.accent}
              stroke="#FFFFFF"
              strokeWidth="1.2"
            />
          </svg>
        </div>

        {/* Plot 2: E-Plane Radiation Pattern (Polar Plot) */}
        <div className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-3.5 lg:col-span-5">
          <div className="mb-1 flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#4B5563] uppercase">
              E-Plane Pattern
            </span>
            <span className="rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2 py-0.5 font-mono text-[10px] font-medium text-[#111111]">
              HPBW {spec.beamwidth}
            </span>
          </div>

          <div className="flex flex-1 items-center justify-center">
            <svg
              viewBox={`0 0 ${POLAR_SIZE} ${POLAR_SIZE}`}
              role="img"
              aria-label={`E-Plane polar radiation pattern for ${spec.label} with ${spec.beamwidth} 3 dB beamwidth`}
              className="h-48 w-48 sm:h-52 sm:w-52"
            >
              {/* Concentric dB Rings (0, -10, -20 dB) */}
              {[
                { db: '0', r: POLAR_R },
                { db: '-10', r: (POLAR_R * 2) / 3 },
                { db: '-20', r: POLAR_R / 3 },
              ].map((ring) => (
                <g key={ring.db}>
                  <circle
                    cx={POLAR_CX}
                    cy={POLAR_CY}
                    r={ring.r}
                    fill="none"
                    stroke={ring.db === '0' ? '#D1D5DB' : '#EAECEF'}
                    strokeDasharray={ring.db === '0' ? undefined : '2 2'}
                    strokeWidth="1"
                  />
                  <text
                    x={POLAR_CX + 3}
                    y={POLAR_CY - ring.r + 9}
                    fill="#9CA3AF"
                    fontSize="7"
                    fontFamily="JetBrains Mono"
                  >
                    {ring.db}
                  </text>
                </g>
              ))}

              {/* Radial Spokes Every 30° */}
              {[0, 30, 60, 90, 120, 150].map((deg) => {
                const rad = ((deg - 90) * Math.PI) / 180;
                const x1 = POLAR_CX + POLAR_R * Math.cos(rad);
                const y1 = POLAR_CY + POLAR_R * Math.sin(rad);
                const x2 = POLAR_CX - POLAR_R * Math.cos(rad);
                const y2 = POLAR_CY - POLAR_R * Math.sin(rad);
                return (
                  <line
                    key={deg}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#F1F3F5"
                    strokeWidth="1"
                  />
                );
              })}

              {/* Cardinal Angle Labels */}
              <text
                x={POLAR_CX}
                y={POLAR_CY - POLAR_R - 8}
                textAnchor="middle"
                fill="#111111"
                fontSize="8.5"
                fontWeight="600"
                fontFamily="JetBrains Mono"
              >
                0°
              </text>
              <text
                x={POLAR_CX + POLAR_R + 12}
                y={POLAR_CY + 3}
                textAnchor="middle"
                fill="#6B7280"
                fontSize="8"
                fontFamily="JetBrains Mono"
              >
                +90°
              </text>
              <text
                x={POLAR_CX - POLAR_R - 13}
                y={POLAR_CY + 3}
                textAnchor="middle"
                fill="#6B7280"
                fontSize="8"
                fontFamily="JetBrains Mono"
              >
                -90°
              </text>
              <text
                x={POLAR_CX}
                y={POLAR_CY + POLAR_R + 14}
                textAnchor="middle"
                fill="#6B7280"
                fontSize="8"
                fontFamily="JetBrains Mono"
              >
                180°
              </text>

              {/* Ghost Pattern Outline (Inactive Topology) */}
              <path
                d={ghostPolarPath}
                fill="none"
                stroke={TOPOLOGIES[otherMode].accent}
                strokeOpacity="0.22"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />

              {/* Smoothly Morphing Active E-Plane Lobe */}
              <motion.path
                initial={false}
                animate={{
                  d: activePolarPath,
                  stroke: spec.accent,
                  fill: spec.accent,
                }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                fillOpacity="0.14"
                strokeWidth="2"
                strokeLinejoin="round"
              />

              {/* Center Origin Dot */}
              <circle cx={POLAR_CX} cy={POLAR_CY} r="2" fill="#111111" />
            </svg>
          </div>
        </div>
      </div>

      {/* 4 Compact Metric Pills */}
      <div className="mt-3.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { label: 'Resonant Freq', value: spec.resonantFreq, delta: 'ISM 5.8 GHz' },
          {
            label: 'Min S11',
            value: spec.minS11,
            delta: mode === 'array' ? '−7.8 dB deeper' : 'vs −26.2 dB array',
          },
          {
            label: 'VSWR',
            value: spec.vswr,
            delta: mode === 'array' ? 'Near-ideal 50 Ω' : 'vs 1.10 array',
          },
          {
            label: 'Peak Gain',
            value: spec.peakGain,
            delta: mode === 'array' ? '+5.3 dB gain' : 'vs 12.1 dBi array',
          },
        ].map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-[#E5E7EB] bg-white px-3 py-2.5"
          >
            <p className="font-mono text-[9.5px] font-medium tracking-wider text-[#9CA3AF] uppercase">
              {metric.label}
            </p>
            <p
              className="mt-0.5 font-mono text-sm font-bold tracking-tight tabular-nums transition-colors duration-200"
              style={{ color: metric.label === 'Resonant Freq' ? '#111111' : spec.accent }}
            >
              {metric.value}
            </p>
            <p className="mt-0.5 font-mono text-[9.5px] text-[#6B7280]">{metric.delta}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
