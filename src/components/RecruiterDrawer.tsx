import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ABOUT_CONTENT,
  AVAILABILITY_STATUS,
  CREDENTIALS,
  EXPERIENCES,
  PROJECTS,
  SITE_META,
  type ProjectItem,
} from '../data/portfolio';
import type { PdfDocumentPreview } from './PdfPreviewModal';

interface RecruiterDrawerProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenPdf: (doc: PdfDocumentPreview) => void;
  onNotify?: (message: string) => void;
}

interface VerifiedEntry {
  id: string;
  org: string;
  role: string;
  period: string;
  doc: PdfDocumentPreview;
}

const CORE_STACK_ROWS = [
  {
    label: 'Hardware / RF / Instrumentation',
    accent: 'text-[#C26D3A]',
    items: [
      'ESP32-WROOM-32',
      'STM32',
      'Arduino',
      'MPU6050 / DS18B20',
      'WCS1700 / ZMPT101B',
      'CST Studio Suite',
      'LabVIEW',
      'PCB & Relay Logic',
    ],
  },
  {
    label: 'Embedded / Robotics / Software',
    accent: 'text-[#0F766E]',
    items: [
      'ROS 2 (Humble/Jazzy)',
      'Gazebo & RViz',
      'CoppeliaSim',
      'C / C++',
      'Python & FastAPI',
      'Verilog / VHDL',
      'UART / SPI / I2C',
    ],
  },
];

export function RecruiterDrawer({
  open,
  onClose,
  onSelectProject,
  onOpenPdf,
  onNotify,
}: RecruiterDrawerProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const flagshipBuilds = useMemo(
    () => PROJECTS.filter((p) => p.featured).slice(0, 3),
    []
  );

  const verifiedList = useMemo<VerifiedEntry[]>(() => {
    const exp = (id: string) => EXPERIENCES.find((e) => e.id === id);
    const cred = (id: string) => CREDENTIALS.find((c) => c.id === id);

    const drdo = exp('drdo-diat-2025');
    const nitttr = exp('nitttr-2025');
    const eaton = exp('eaton-2025');
    const iisc = cred('iisc-perovskite');
    const vit = cred('vit-esp32-workshop');
    const tekcluster = cred('tekcluster-winner');

    const rows: Array<VerifiedEntry | null> = [
      drdo
        ? {
            id: 'rec-drdo',
            org: 'DIAT · DRDO',
            role: 'Research Intern · Microstrip Patch Antenna & Arrays',
            period: 'Jun – Aug 2025',
            doc: {
              title: drdo.certificateTitle,
              url: drdo.certificateUrl,
              subtitle: `${drdo.organization} · ${drdo.period}`,
              credentialId: drdo.credentialId,
            },
          }
        : null,
      nitttr
        ? {
            id: 'rec-nitttr',
            org: 'NITTTR Chennai',
            role: 'Research Intern · UAV Systems & Electronics',
            period: 'Dec 2025 – Jan 2026',
            doc: {
              title: nitttr.certificateTitle,
              url: nitttr.certificateUrl,
              subtitle: `${nitttr.organization} · ${nitttr.period}`,
              credentialId: nitttr.credentialId,
            },
          }
        : null,
      eaton
        ? {
            id: 'rec-eaton',
            org: 'Eaton',
            role: 'Industrial Intern · Power Quality Systems',
            period: 'Dec 2025',
            doc: {
              title: eaton.certificateTitle,
              url: eaton.certificateUrl,
              subtitle: `${eaton.organization} · ${eaton.period}`,
              credentialId: eaton.credentialId,
            },
          }
        : null,
      iisc?.certificateUrl
        ? {
            id: 'rec-iisc',
            org: 'IISc Bengaluru',
            role: 'CeNSE Workshop · Perovskite Solar Fabrication',
            period: 'Mar 2026',
            doc: {
              title: iisc.title,
              url: iisc.certificateUrl,
              subtitle: iisc.issuer,
              credentialId: iisc.credentialId,
            },
          }
        : null,
      vit?.certificateUrl
        ? {
            id: 'rec-vit',
            org: 'VIT Vellore',
            role: 'SENSE Workshop · IoT Made Easy with ESP32',
            period: 'Mar 2026',
            doc: {
              title: vit.title,
              url: vit.certificateUrl,
              subtitle: vit.issuer,
              credentialId: vit.credentialId,
            },
          }
        : null,
      tekcluster?.certificateUrl
        ? {
            id: 'rec-tekcluster',
            org: "TekCluster '24 — 1st Place",
            role: 'National Paper Presentation · GPS Speed Regulation',
            period: 'Sep 2024',
            doc: {
              title: tekcluster.title,
              url: tekcluster.certificateUrl,
              subtitle: tekcluster.issuer,
              credentialId: tekcluster.credentialId,
            },
          }
        : null,
    ];

    return rows.filter((r): r is VerifiedEntry => r !== null);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopiedEmail(true);
      onNotify?.(`Email copied to clipboard (${SITE_META.email})`);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      onNotify?.(`Copy manually: ${SITE_META.email}`);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="recruiter-drawer-title"
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-lg flex-col border-l border-[#E5E7EB] bg-white shadow-2xl"
          >
            {/* Top Bar */}
            <div className="flex shrink-0 items-center justify-between border-b border-[#E5E7EB] bg-[#FAFAFA] px-5 py-3.5 sm:px-6">
              <div className="flex items-center gap-2">
                <FileText className="h-3.5 w-3.5 text-[#C26D3A]" />
                <span className="font-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#4B5563] uppercase">
                  Executive Dossier · 60s Brief
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Recruiter Quick View"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#4B5563] transition-colors hover:border-[#111111] hover:text-[#111111]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable 5-Block Dossier Content */}
            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-6">
              {/* 1. Header & Snapshot */}
              <section aria-labelledby="recruiter-drawer-title">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h2
                      id="recruiter-drawer-title"
                      className="text-2xl font-extrabold tracking-[-0.03em] text-[#111111]"
                    >
                      {SITE_META.name}
                    </h2>
                    <p className="mt-1 text-[13.5px] font-medium text-[#374151]">
                      B.Tech Electronics &amp; Instrumentation Engineering · PTU (&apos;23–&apos;27)
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] text-[#4B5563]">
                  <span className="rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2 py-0.5 font-semibold text-[#111111]">
                    {ABOUT_CONTENT.education.cgpa} CGPA · {ABOUT_CONTENT.education.backlogs}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#6B7280]">
                    <MapPin className="h-3 w-3 text-[#C26D3A]" />
                    <span>{SITE_META.location}</span>
                  </span>
                </div>

                {/* Pulsing Emerald Availability Pill */}
                <div className="mt-3.5 inline-flex max-w-full items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#FAFAFA] px-3 py-1.5">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  <span className="font-mono text-[10.5px] font-medium text-[#374151]">
                    {AVAILABILITY_STATUS}
                  </span>
                </div>
              </section>

              {/* 2. 1-Click Action Bar */}
              <section aria-label="Quick contact actions" className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <a
                  href={SITE_META.resumeUrl}
                  download="Sivasankaran_Resume.pdf"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#111111] px-3.5 py-2.5 text-xs font-semibold text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0F766E]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Resume PDF</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#111111] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#111111]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0F766E]" />
                      <span className="text-[#0F766E]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#C26D3A]" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <div className="grid grid-cols-2 gap-1.5">
                  <a
                    href={SITE_META.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-2.5 font-mono text-[11px] font-medium text-[#111111] transition-colors hover:border-[#111111] hover:bg-white"
                  >
                    <span>in</span>
                    <ExternalLink className="h-3 w-3 text-[#6B7280]" />
                  </a>
                  <a
                    href={SITE_META.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-2.5 font-mono text-[11px] font-medium text-[#111111] transition-colors hover:border-[#111111] hover:bg-white"
                  >
                    <span>gh</span>
                    <ExternalLink className="h-3 w-3 text-[#6B7280]" />
                  </a>
                </div>
              </section>

              {/* 3. Top 3 Flagship Builds */}
              <section aria-labelledby="rec-builds-heading" className="border-t border-[#F0F1F3] pt-5">
                <div className="flex items-center justify-between">
                  <h3
                    id="rec-builds-heading"
                    className="font-mono text-[10.5px] font-semibold tracking-[0.16em] text-[#6B7280] uppercase"
                  >
                    Top 3 Flagship Builds
                  </h3>
                  <span className="font-mono text-[10px] text-[#9CA3AF]">Click to inspect</span>
                </div>

                <div className="mt-3 space-y-2">
                  {flagshipBuilds.map((project) => {
                    const hasSimulator =
                      project.id === 'intellipump-twin' || project.id === 'eyantra-niti-vahan';
                    return (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProject(project);
                        }}
                        className="group flex w-full items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-3 text-left transition-all duration-200 hover:border-[#111111] hover:bg-white hover:shadow-xs"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-bold text-[#111111]">{project.title}</span>
                            {hasSimulator && (
                              <span className="inline-flex items-center gap-1 rounded-full border border-[#0F766E]/30 bg-[#0F766E]/8 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#0F766E]">
                                <Sparkles className="h-2.5 w-2.5" />
                                <span>Live Simulator</span>
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 truncate text-xs text-[#6B7280]">
                            {project.subtitle} · {project.tags.slice(0, 3).join(', ')}
                          </p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9CA3AF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C26D3A]" />
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* 4. Verified Experience & Training */}
              <section aria-labelledby="rec-verified-heading" className="border-t border-[#F0F1F3] pt-5">
                <div className="flex items-center justify-between">
                  <h3
                    id="rec-verified-heading"
                    className="font-mono text-[10.5px] font-semibold tracking-[0.16em] text-[#6B7280] uppercase"
                  >
                    Verified Experience &amp; Training
                  </h3>
                  <span className="font-mono text-[10px] text-[#9CA3AF]">Direct proofs</span>
                </div>

                <ul className="mt-3 divide-y divide-[#F0F1F3] rounded-xl border border-[#E5E7EB] bg-white">
                  {verifiedList.map((entry) => (
                    <li
                      key={entry.id}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-2">
                          <span className="text-[13px] font-bold text-[#111111]">{entry.org}</span>
                          <span className="font-mono text-[10px] text-[#9CA3AF]">
                            {entry.period}
                          </span>
                        </div>
                        <p className="truncate text-xs text-[#6B7280]">{entry.role}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenPdf(entry.doc);
                        }}
                        className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2 py-1 font-mono text-[10.5px] font-semibold text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white"
                      >
                        <span>Cert ↗</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 5. Core Stack Matrix */}
              <section aria-labelledby="rec-stack-heading" className="border-t border-[#F0F1F3] pt-5">
                <h3
                  id="rec-stack-heading"
                  className="font-mono text-[10.5px] font-semibold tracking-[0.16em] text-[#6B7280] uppercase"
                >
                  Core Stack Matrix
                </h3>

                <div className="mt-3 space-y-2.5">
                  {CORE_STACK_ROWS.map((row) => (
                    <div
                      key={row.label}
                      className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-3.5"
                    >
                      <p
                        className={`font-mono text-[10px] font-semibold tracking-[0.12em] uppercase ${row.accent}`}
                      >
                        {row.label}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {row.items.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#E5E7EB] bg-white px-2 py-0.5 font-mono text-[10.5px] text-[#111111]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Subtle Footer */}
            <div className="flex shrink-0 items-center justify-between border-t border-[#E5E7EB] bg-[#FAFAFA] px-5 py-3 font-mono text-[10px] text-[#6B7280] sm:px-6">
              <span>{SITE_META.email}</span>
              <span>ESC to close</span>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
