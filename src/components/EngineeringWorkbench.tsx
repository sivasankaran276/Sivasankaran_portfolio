import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Cpu, Terminal } from 'lucide-react';
import {
  PROJECTS,
  WORKBENCH_TOOLS,
  type ProjectItem,
  type WorkbenchTabId,
  type WorkbenchTraceLink,
} from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

interface EngineeringWorkbenchProps {
  onSelectProject: (project: ProjectItem) => void;
  onNavigateTarget: (targetId: string, section: 'experience' | 'certificates') => void;
}

const TABS: { id: WorkbenchTabId; label: string; icon: typeof Cpu }[] = [
  { id: 'physical', label: 'Physical Bench', icon: Cpu },
  { id: 'simulation', label: 'Simulation & Software', icon: Terminal },
];

export function EngineeringWorkbench({
  onSelectProject,
  onNavigateTarget,
}: EngineeringWorkbenchProps) {
  const [activeTab, setActiveTab] = useState<WorkbenchTabId>('physical');
  const [selectedToolId, setSelectedToolId] = useState<string>('esp32');
  const [hoveredToolId, setHoveredToolId] = useState<string | null>(null);

  const visibleTools = useMemo(
    () => WORKBENCH_TOOLS.filter((tool) => tool.tab === activeTab),
    [activeTab]
  );

  const activeTool = useMemo(() => {
    const targetId = hoveredToolId ?? selectedToolId;
    return visibleTools.find((t) => t.id === targetId) ?? visibleTools[0];
  }, [hoveredToolId, selectedToolId, visibleTools]);

  const handleTabChange = (nextTab: WorkbenchTabId) => {
    setActiveTab(nextTab);
    setHoveredToolId(null);
    const firstInTab = WORKBENCH_TOOLS.find((t) => t.tab === nextTab);
    if (firstInTab) {
      setSelectedToolId(firstInTab.id);
    }
  };

  const handleTraceClick = (trace: WorkbenchTraceLink) => {
    if (trace.kind === 'project') {
      const project = PROJECTS.find((p) => p.id === trace.targetId);
      if (project) {
        onSelectProject(project);
      }
      return;
    }

    onNavigateTarget(
      trace.targetId,
      trace.kind === 'experience' ? 'experience' : 'certificates'
    );
  };

  const accentDot = activeTab === 'physical' ? 'bg-[#C26D3A]' : 'bg-[#0F766E]';
  const accentText = activeTab === 'physical' ? 'text-[#C26D3A]' : 'text-[#0F766E]';

  return (
    <SpotlightCard
      glowColor={
        activeTab === 'physical' ? 'rgba(194, 109, 58, 0.07)' : 'rgba(15, 118, 110, 0.07)'
      }
      className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-colors duration-300 hover:border-[#D1D5DB] sm:p-7"
    >
      {/* Top Header + Sliding Tab Pill */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <span className={`h-1.5 w-1.5 rounded-full ${accentDot}`} />
            <span className="font-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#6B7280] uppercase">
              Interactive Engineering Workbench
            </span>
          </div>
          <p className="mt-1 text-xs text-[#6B7280]">
            Hover or select any instrument or tool to trace where it was deployed.
          </p>
        </div>

        {/* Framer Motion Sliding Pill Tabs */}
        <div
          role="tablist"
          aria-label="Engineering Workbench categories"
          className="inline-flex self-start rounded-full border border-[#E5E7EB] bg-[#F7F7F7] p-1 sm:self-auto"
        >
          {TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleTabChange(tab.id)}
                className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium transition-colors duration-200 ${
                  isSelected ? 'text-white' : 'text-[#4B5563] hover:text-[#111111]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="workbenchActivePill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#111111] shadow-xs"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tool Chips Row */}
      <div
        className="mt-5 flex flex-wrap gap-2"
        onMouseLeave={() => setHoveredToolId(null)}
      >
        {visibleTools.map((tool) => {
          const isActive = activeTool?.id === tool.id;
          return (
            <button
              key={tool.id}
              type="button"
              onMouseEnter={() => setHoveredToolId(tool.id)}
              onFocus={() => setHoveredToolId(tool.id)}
              onClick={() => setSelectedToolId(tool.id)}
              aria-pressed={selectedToolId === tool.id}
              className={`group inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#111111]/15 ${
                isActive
                  ? 'border-[#111111] bg-[#111111] text-white shadow-xs'
                  : 'border-[#E5E7EB] bg-[#FAFAFA] text-[#374151] hover:border-[#111111]/60 hover:bg-white hover:text-[#111111]'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full transition-colors ${
                  isActive
                    ? activeTab === 'physical'
                      ? 'bg-[#C26D3A]'
                      : 'bg-[#2DD4BF]'
                    : 'bg-[#D1D5DB] group-hover:bg-[#9CA3AF]'
                }`}
              />
              <span>{tool.name}</span>
            </button>
          );
        })}
      </div>

      {/* Compact Inline Trace Bar */}
      <div className="mt-5 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-4 py-3.5">
        <AnimatePresence mode="wait" initial={false}>
          {activeTool && (
            <motion.div
              key={activeTool.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="flex flex-col justify-between gap-3 md:flex-row md:items-center"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-mono text-xs font-semibold text-[#111111]">
                    {activeTool.name}
                  </span>
                  <span className={`font-mono text-xs ${accentText}`} aria-hidden="true">
                    →
                  </span>
                  <span className="text-xs text-[#4B5563]">{activeTool.role}</span>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                {activeTool.traces.map((trace) => (
                  <button
                    key={`${activeTool.id}-${trace.targetId}`}
                    type="button"
                    onClick={() => handleTraceClick(trace)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 font-mono text-[11px] font-medium text-[#111111] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#111111] hover:bg-[#111111] hover:text-white"
                  >
                    <span className="text-[9.5px] tracking-wider text-[#9CA3AF] uppercase">
                      {trace.kind === 'project' ? 'Case' : trace.kind === 'experience' ? 'Role' : 'Cert'}
                    </span>
                    <span>{trace.label}</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0 text-[#C26D3A]" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SpotlightCard>
  );
}
