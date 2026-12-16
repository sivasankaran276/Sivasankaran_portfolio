import { useEffect, useMemo, useRef, useState } from 'react';
import { Activity, Gauge, Thermometer, Zap } from 'lucide-react';

type SimModeId = 'normal' | 'bearing' | 'dryrun' | 'overcurrent';

interface SimModeConfig {
  id: SimModeId;
  label: string;
  targets: {
    vibration: number; // mm/s RMS
    temp: number; // °C
    voltage: number; // V AC
    current: number; // A
    health: number; // 0-100
  };
  jitter: {
    vibration: number;
    temp: number;
    voltage: number;
    current: number;
  };
  severity: 'healthy' | 'warning' | 'critical';
  diagnostic: string;
}

const SIM_MODES: SimModeConfig[] = [
  {
    id: 'normal',
    label: 'Normal Operation',
    targets: { vibration: 1.8, temp: 41.2, voltage: 230.2, current: 2.4, health: 97 },
    jitter: { vibration: 0.18, temp: 0.35, voltage: 0.9, current: 0.08 },
    severity: 'healthy',
    diagnostic: 'Healthy · Nominal 1/2 HP Load',
  },
  {
    id: 'bearing',
    label: 'Bearing Fault',
    targets: { vibration: 9.4, temp: 68.0, voltage: 229.6, current: 3.1, health: 44 },
    jitter: { vibration: 0.85, temp: 0.6, voltage: 0.9, current: 0.15 },
    severity: 'warning',
    diagnostic: 'Alert · High-Frequency Bearing Vibration Detected',
  },
  {
    id: 'dryrun',
    label: 'Dry Run / Cavitation',
    targets: { vibration: 6.2, temp: 74.2, voltage: 231.1, current: 1.2, health: 33 },
    jitter: { vibration: 0.65, temp: 0.7, voltage: 0.8, current: 0.14 },
    severity: 'critical',
    diagnostic: 'Critical · Underload Current & Thermal Rise (Dry Run)',
  },
  {
    id: 'overcurrent',
    label: 'Overcurrent',
    targets: { vibration: 3.1, temp: 82.0, voltage: 228.5, current: 5.6, health: 26 },
    jitter: { vibration: 0.3, temp: 0.65, voltage: 0.85, current: 0.24 },
    severity: 'critical',
    diagnostic: 'Trip Risk · Locked-Rotor Overcurrent & Stator Heat',
  },
];

interface TelemetrySample {
  vibration: number;
  temp: number;
  voltage: number;
  current: number;
  health: number;
}

const HISTORY_LENGTH = 36;
const VIB_MAX = 12;
const CURR_MAX = 7;

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function noise(amplitude: number): number {
  return (Math.random() - 0.5) * 2 * amplitude;
}

function createInitialHistory(config: SimModeConfig): TelemetrySample[] {
  const samples: TelemetrySample[] = [];
  for (let i = 0; i < HISTORY_LENGTH; i++) {
    const wave = Math.sin(i * 0.65) * config.jitter.vibration * 0.45;
    samples.push({
      vibration: clamp(config.targets.vibration + wave + noise(config.jitter.vibration * 0.6), 0.3, VIB_MAX),
      temp: config.targets.temp + noise(config.jitter.temp * 0.5),
      voltage: clamp(config.targets.voltage + noise(config.jitter.voltage), 228.0, 232.0),
      current: clamp(config.targets.current + noise(config.jitter.current * 0.6), 0.4, CURR_MAX),
      health: Math.round(clamp(config.targets.health + noise(1.2), 0, 100)),
    });
  }
  return samples;
}

function buildPolyline(
  values: number[],
  maxVal: number,
  width: number,
  height: number,
  padX: number,
  padY: number
): { points: string; lastX: number; lastY: number } {
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;
  const stepX = values.length > 1 ? innerW / (values.length - 1) : 0;

  let lastX = padX;
  let lastY = padY + innerH;

  const coords = values.map((val, idx) => {
    const x = padX + idx * stepX;
    const norm = clamp(val / maxVal, 0, 1);
    const y = padY + innerH - norm * innerH;
    lastX = x;
    lastY = y;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  return { points: coords.join(' '), lastX, lastY };
}

export function IntelliPumpSimulator() {
  const [modeId, setModeId] = useState<SimModeId>('normal');
  const modeRef = useRef<SimModeConfig>(SIM_MODES[0]);
  const tickRef = useRef(0);

  const [history, setHistory] = useState<TelemetrySample[]>(() =>
    createInitialHistory(SIM_MODES[0])
  );

  const activeMode = useMemo(
    () => SIM_MODES.find((m) => m.id === modeId) ?? SIM_MODES[0],
    [modeId]
  );

  useEffect(() => {
    modeRef.current = activeMode;
  }, [activeMode]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      tickRef.current += 1;
      const cfg = modeRef.current;

      setHistory((prev) => {
        const last = prev[prev.length - 1];
        const alpha = 0.42;

        // Add subtle high-frequency harmonic oscillation during bearing/cavitation faults
        const harmonic =
          cfg.id === 'bearing'
            ? Math.sin(tickRef.current * 1.9) * 0.55
            : cfg.id === 'dryrun'
              ? Math.sin(tickRef.current * 1.3) * 0.4
              : Math.sin(tickRef.current * 0.8) * 0.08;

        const nextVibration = clamp(
          last.vibration + (cfg.targets.vibration - last.vibration) * alpha + harmonic + noise(cfg.jitter.vibration),
          0.3,
          VIB_MAX - 0.3
        );
        const nextTemp = clamp(
          last.temp + (cfg.targets.temp - last.temp) * 0.36 + noise(cfg.jitter.temp),
          25,
          98
        );
        const nextVoltage = clamp(
          last.voltage + (cfg.targets.voltage - last.voltage) * 0.5 + noise(cfg.jitter.voltage),
          228.0,
          232.0
        );
        const nextCurrent = clamp(
          last.current + (cfg.targets.current - last.current) * alpha + noise(cfg.jitter.current),
          0.5,
          CURR_MAX - 0.2
        );
        const nextHealth = Math.round(
          clamp(last.health + (cfg.targets.health - last.health) * 0.45 + noise(1.1), 0, 100)
        );

        const nextSample: TelemetrySample = {
          vibration: nextVibration,
          temp: nextTemp,
          voltage: nextVoltage,
          current: nextCurrent,
          health: nextHealth,
        };

        return [...prev.slice(1), nextSample];
      });
    }, 400);

    return () => window.clearInterval(intervalId);
  }, []);

  const latest = history[history.length - 1];

  const svgWidth = 560;
  const svgHeight = 112;
  const padX = 12;
  const padY = 12;

  const vibTrace = useMemo(
    () =>
      buildPolyline(
        history.map((s) => s.vibration),
        VIB_MAX,
        svgWidth,
        svgHeight,
        padX,
        padY
      ),
    [history]
  );

  const currTrace = useMemo(
    () =>
      buildPolyline(
        history.map((s) => s.current),
        CURR_MAX,
        svgWidth,
        svgHeight,
        padX,
        padY
      ),
    [history]
  );

  const healthBadgeStyle =
    activeMode.severity === 'healthy'
      ? 'border-emerald-200 bg-emerald-50/80 text-emerald-800'
      : activeMode.severity === 'warning'
        ? 'border-[#C26D3A]/35 bg-[#C26D3A]/10 text-[#9A4E22]'
        : 'border-red-200 bg-red-50 text-red-800';

  const healthDotStyle =
    activeMode.severity === 'healthy'
      ? 'bg-emerald-500'
      : activeMode.severity === 'warning'
        ? 'bg-[#C26D3A]'
        : 'bg-red-500';

  const sensors = [
    {
      label: 'Vibration',
      part: 'MPU6050',
      value: latest.vibration.toFixed(1),
      unit: 'mm/s RMS',
      alert: latest.vibration >= 4.5,
      accent: 'text-[#C26D3A]',
      icon: Activity,
    },
    {
      label: 'Motor Temp',
      part: 'DS18B20',
      value: latest.temp.toFixed(1),
      unit: '°C',
      alert: latest.temp >= 60,
      accent: 'text-[#C26D3A]',
      icon: Thermometer,
    },
    {
      label: 'Line Voltage',
      part: 'ZMPT101B',
      value: latest.voltage.toFixed(1),
      unit: 'V AC',
      alert: false,
      accent: 'text-[#0F766E]',
      icon: Zap,
    },
    {
      label: 'Load Current',
      part: 'WCS1700',
      value: latest.current.toFixed(2),
      unit: 'A',
      alert: latest.current >= 4.2 || latest.current <= 1.5,
      accent: 'text-[#0F766E]',
      icon: Gauge,
    },
  ];

  return (
    <div className="border-b border-[#E5E7EB] bg-[#F7F7F7] px-5 py-4 sm:px-6 sm:py-5">
      {/* Top Row: Simulator Label + Live Health Index Pill */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0F766E] opacity-65" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0F766E]" />
          </span>
          <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#4B5563] uppercase">
            Live Digital Twin Simulator
          </span>
        </div>

        <div
          role="status"
          aria-live="polite"
          className={`inline-flex flex-wrap items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium transition-colors duration-300 ${healthBadgeStyle}`}
        >
          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${healthDotStyle}`} />
          <span className="font-semibold tabular-nums">Health {latest.health}%</span>
          <span className="opacity-40">|</span>
          <span className="font-sans text-[11px] font-medium">{activeMode.diagnostic}</span>
        </div>
      </div>

      {/* Mode Selector Pills */}
      <div
        role="radiogroup"
        aria-label="Pump operating fault mode"
        className="mt-3.5 flex flex-wrap gap-1.5"
      >
        {SIM_MODES.map((mode) => {
          const isSelected = mode.id === modeId;
          return (
            <button
              key={mode.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => setModeId(mode.id)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-all duration-150 ${
                isSelected
                  ? 'border-[#111111] bg-[#111111] text-white shadow-2xs'
                  : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#9CA3AF] hover:text-[#111111]'
              }`}
            >
              {mode.label}
            </button>
          );
        })}
      </div>

      {/* Four Compact Real-Time Sensor Readout Cards */}
      <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {sensors.map((sensor) => {
          const Icon = sensor.icon;
          return (
            <div
              key={sensor.part}
              className={`rounded-xl border bg-white px-3 py-2.5 transition-colors duration-200 ${
                sensor.alert ? 'border-[#C26D3A]/45' : 'border-[#E5E7EB]'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[10px] font-medium text-[#6B7280]">
                  {sensor.part}
                </span>
                <Icon
                  className={`h-3.5 w-3.5 ${sensor.alert ? 'text-[#C26D3A]' : sensor.accent}`}
                />
              </div>
              <p className="mt-1 text-[11px] font-medium text-[#4B5563]">{sensor.label}</p>
              <div className="mt-0.5 flex items-baseline gap-1">
                <span
                  className={`font-mono text-lg font-bold tracking-tight tabular-nums ${
                    sensor.alert ? 'text-[#B4531F]' : 'text-[#111111]'
                  }`}
                >
                  {sensor.value}
                </span>
                <span className="font-mono text-[10px] text-[#6B7280]">{sensor.unit}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Scrolling SVG Waveform Strip */}
      <div className="mt-3 rounded-xl border border-[#E5E7EB] bg-white p-3">
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium text-[#4B5563]">
              <span className="h-2 w-2 rounded-full bg-[#C26D3A]" />
              <span>Vibration (mm/s)</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium text-[#4B5563]">
              <span className="h-2 w-2 rounded-full bg-[#0F766E]" />
              <span>Current (A)</span>
            </span>
          </div>
          <span className="font-mono text-[10px] text-[#9CA3AF]">
            ESP32 STREAM · 400ms CADENCE
          </span>
        </div>

        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="h-24 w-full overflow-visible sm:h-28"
          role="img"
          aria-label="Live scrolling telemetry waveform for pump vibration and load current"
        >
          {/* Subtle horizontal reference gridlines */}
          {[0.25, 0.5, 0.75].map((ratio) => {
            const y = padY + (svgHeight - padY * 2) * ratio;
            return (
              <line
                key={ratio}
                x1={padX}
                y1={y}
                x2={svgWidth - padX}
                y2={y}
                stroke="#F1F3F5"
                strokeWidth="1"
              />
            );
          })}

          {/* Baseline axis */}
          <line
            x1={padX}
            y1={svgHeight - padY}
            x2={svgWidth - padX}
            y2={svgHeight - padY}
            stroke="#E5E7EB"
            strokeWidth="1"
          />

          {/* Vibration Alarm Threshold Reference Line (4.5 mm/s) */}
          <line
            x1={padX}
            y1={padY + (svgHeight - padY * 2) * (1 - 4.5 / VIB_MAX)}
            x2={svgWidth - padX}
            y2={padY + (svgHeight - padY * 2) * (1 - 4.5 / VIB_MAX)}
            stroke="#C26D3A"
            strokeOpacity="0.28"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Vibration Trace — Copper (#C26D3A) */}
          <polyline
            fill="none"
            stroke="#C26D3A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={vibTrace.points}
          />
          <circle cx={vibTrace.lastX} cy={vibTrace.lastY} r="3.2" fill="#C26D3A" />

          {/* Current Trace — Teal (#0F766E) */}
          <polyline
            fill="none"
            stroke="#0F766E"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={currTrace.points}
          />
          <circle cx={currTrace.lastX} cy={currTrace.lastY} r="3.2" fill="#0F766E" />
        </svg>
      </div>
    </div>
  );
}
