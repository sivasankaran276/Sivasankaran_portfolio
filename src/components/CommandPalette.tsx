import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import { CREDENTIALS, EXPERIENCES, PROJECTS, SITE_META, type ProjectItem } from '../data/portfolio';
import type { PdfDocumentPreview } from './PdfPreviewModal';

type CommandGroup = 'Quick Actions' | 'Sections' | 'Projects' | 'Verified Certificates';

interface CommandEntry {
  id: string;
  group: CommandGroup;
  title: string;
  subtitle: string;
  keywords: string;
  badge?: string;
  icon: 'brief' | 'section' | 'project' | 'cert' | 'download' | 'copy' | 'external';
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenPdf: (doc: PdfDocumentPreview) => void;
  onOpenRecruiterView: () => void;
  onNotify: (message: string) => void;
}

const GROUP_ORDER: CommandGroup[] = [
  'Quick Actions',
  'Sections',
  'Projects',
  'Verified Certificates',
];

function CommandIcon({ type, active }: { type: CommandEntry['icon']; active: boolean }) {
  const base = active ? 'text-[#C26D3A]' : 'text-[#6B7280]';
  switch (type) {
    case 'brief':
      return <FileText className={`h-4 w-4 ${base}`} />;
    case 'section':
      return <Compass className={`h-4 w-4 ${base}`} />;
    case 'project':
      return <Cpu className={`h-4 w-4 ${active ? 'text-[#0F766E]' : 'text-[#6B7280]'}`} />;
    case 'cert':
      return <FileCheck2 className={`h-4 w-4 ${base}`} />;
    case 'download':
      return <Download className={`h-4 w-4 ${base}`} />;
    case 'copy':
      return <Copy className={`h-4 w-4 ${active ? 'text-[#0F766E]' : 'text-[#6B7280]'}`} />;
    case 'external':
      return <ExternalLink className={`h-4 w-4 ${base}`} />;
    default:
      return <Terminal className={`h-4 w-4 ${base}`} />;
  }
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onOpenPdf,
  onOpenRecruiterView,
  onNotify,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const itemRefs = useRef<Map<number, HTMLButtonElement>>(new Map());

  const allCommands = useMemo<CommandEntry[]>(() => {
    const jumpToSection = (id: string) => {
      onClose();
      window.requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    };

    const sectionItems: CommandEntry[] = [
      {
        id: 'sec-about',
        group: 'Sections',
        title: 'About',
        subtitle: 'Dual-discipline capabilities, bio, education & research',
        keywords: 'about skills education bio ptu',
        badge: '#about',
        icon: 'section',
        action: () => jumpToSection('about'),
      },
      {
        id: 'sec-projects',
        group: 'Sections',
        title: 'Projects',
        subtitle: 'Featured hardware, digital twin & robotics case studies',
        keywords: 'projects work portfolio case studies',
        badge: '#projects',
        icon: 'section',
        action: () => jumpToSection('projects'),
      },
      {
        id: 'sec-experience',
        group: 'Sections',
        title: 'Experience',
        subtitle: 'Internships at DIAT DRDO, NITTTR, Eaton, CSES & Welcord',
        keywords: 'experience internships timeline work history',
        badge: '#experience',
        icon: 'section',
        action: () => jumpToSection('experience'),
      },
      {
        id: 'sec-certificates',
        group: 'Sections',
        title: 'Certificates',
        subtitle: 'Verified internships, workshops, awards & credentials',
        keywords: 'certificates credentials achievements awards workshops',
        badge: '#certificates',
        icon: 'section',
        action: () => jumpToSection('certificates'),
      },
      {
        id: 'sec-contact',
        group: 'Sections',
        title: 'Contact',
        subtitle: 'Email, phone, LinkedIn & direct inquiry form',
        keywords: 'contact email phone hire message',
        badge: '#contact',
        icon: 'section',
        action: () => jumpToSection('contact'),
      },
    ];

    const projectItems: CommandEntry[] = PROJECTS.map((project) => ({
      id: `proj-${project.id}`,
      group: 'Projects',
      title: project.id === 'pid-line-follower' ? 'Line Following Robot' : project.title,
      subtitle: `${project.subtitle} · ${project.year}`,
      keywords: `${project.title} ${project.subtitle} ${project.tags.join(' ')} ${project.category}`,
      badge: project.id === 'intellipump-twin' ? 'Live Twin' : 'Case Study',
      icon: 'project',
      action: () => {
        onClose();
        onSelectProject(project);
      },
    }));

    const findExp = (id: string) => EXPERIENCES.find((e) => e.id === id);
    const findCred = (id: string) => CREDENTIALS.find((c) => c.id === id);

    const drdo = findExp('drdo-diat-2025');
    const nitttr = findExp('nitttr-2025');
    const eaton = findExp('eaton-2025');
    const cses = findExp('cses-2026');
    const iisc = findCred('iisc-perovskite');
    const vit = findCred('vit-esp32-workshop');
    const tekcluster = findCred('tekcluster-winner');

    const certSpecs: Array<{
      id: string;
      title: string;
      subtitle: string;
      keywords: string;
      doc: PdfDocumentPreview | null;
    }> = [
      {
        id: 'cert-cmd-drdo',
        title: 'DRDO Antenna',
        subtitle: 'DIAT (DRDO) Pune · Microstrip Patch Antenna & Array Design',
        keywords: 'drdo diat antenna rf cst studio pune certificate',
        doc: drdo
          ? {
              title: drdo.certificateTitle,
              url: drdo.certificateUrl,
              subtitle: `${drdo.organization} · ${drdo.period}`,
              credentialId: drdo.credentialId,
            }
          : null,
      },
      {
        id: 'cert-cmd-nitttr',
        title: 'NITTTR UAV',
        subtitle: 'NITTTR Chennai · UAV Systems & Electronics Research Intern',
        keywords: 'nitttr chennai uav drone avionics electronics certificate',
        doc: nitttr
          ? {
              title: nitttr.certificateTitle,
              url: nitttr.certificateUrl,
              subtitle: `${nitttr.organization} · ${nitttr.period}`,
              credentialId: nitttr.credentialId,
            }
          : null,
      },
      {
        id: 'cert-cmd-eaton',
        title: 'Eaton',
        subtitle: 'Eaton Power Quality Pvt. Ltd. · Industrial Intern',
        keywords: 'eaton power quality ups industrial internship certificate',
        doc: eaton
          ? {
              title: eaton.certificateTitle,
              url: eaton.certificateUrl,
              subtitle: `${eaton.organization} · ${eaton.period}`,
              credentialId: eaton.credentialId,
            }
          : null,
      },
      {
        id: 'cert-cmd-cses',
        title: 'CSES',
        subtitle: 'Cornerstone Engineering Solutions · Master Relay Logic Design',
        keywords: 'cses cornerstone relay logic pcb schematic certificate',
        doc: cses
          ? {
              title: cses.certificateTitle,
              url: cses.certificateUrl,
              subtitle: `${cses.organization} · ${cses.period}`,
              credentialId: cses.credentialId,
            }
          : null,
      },
      {
        id: 'cert-cmd-iisc',
        title: 'IISc Bengaluru',
        subtitle: 'CeNSE, IISc Bengaluru · Perovskite Solar Cell Workshop',
        keywords: 'iisc bengaluru bangalore cense perovskite solar workshop certificate',
        doc: iisc?.certificateUrl
          ? {
              title: iisc.title,
              url: iisc.certificateUrl,
              subtitle: iisc.issuer,
              credentialId: iisc.credentialId,
            }
          : null,
      },
      {
        id: 'cert-cmd-vit',
        title: 'VIT ESP32',
        subtitle: 'SENSE, VIT Vellore · IoT Made Easy with ESP32 Workshop',
        keywords: 'vit vellore esp32 iot sense workshop certificate',
        doc: vit?.certificateUrl
          ? {
              title: vit.title,
              url: vit.certificateUrl,
              subtitle: vit.issuer,
              credentialId: vit.credentialId,
            }
          : null,
      },
      {
        id: 'cert-cmd-tekcluster',
        title: "TekCluster '24",
        subtitle: '1st Place · National Paper Presentation (GPS Speed Regulation)',
        keywords: 'tekcluster 24 first place award paper presentation aiml certificate',
        doc: tekcluster?.certificateUrl
          ? {
              title: tekcluster.title,
              url: tekcluster.certificateUrl,
              subtitle: tekcluster.issuer,
              credentialId: tekcluster.credentialId,
            }
          : null,
      },
    ];

    const certificateItems: CommandEntry[] = certSpecs
      .filter((c): c is typeof c & { doc: PdfDocumentPreview } => Boolean(c.doc))
      .map((c) => ({
        id: c.id,
        group: 'Verified Certificates',
        title: c.title,
        subtitle: c.subtitle,
        keywords: c.keywords,
        badge: 'Verified',
        icon: 'cert',
        action: () => {
          onClose();
          onOpenPdf(c.doc);
        },
      }));

    const quickActionItems: CommandEntry[] = [
      {
        id: 'act-recruiter-view',
        group: 'Quick Actions',
        title: 'Open Recruiter Quick View',
        subtitle: '60-second executive dossier · resume, flagship builds & verified certs',
        keywords: 'recruiter quick view dossier hiring brief summary executive cv',
        badge: 'Dossier',
        icon: 'brief',
        action: () => {
          onClose();
          onOpenRecruiterView();
        },
      },
      {
        id: 'act-resume',
        group: 'Quick Actions',
        title: 'Download Resume PDF',
        subtitle: 'Sivasankaran_Resume.pdf · Latest CV',
        keywords: 'download resume cv pdf sivasankaran',
        badge: 'PDF',
        icon: 'download',
        action: () => {
          onClose();
          const link = document.createElement('a');
          link.href = SITE_META.resumeUrl;
          link.download = 'Sivasankaran_Resume.pdf';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          onNotify('Downloading Sivasankaran_Resume.pdf');
        },
      },
      {
        id: 'act-copy-email',
        group: 'Quick Actions',
        title: 'Copy Email',
        subtitle: SITE_META.email,
        keywords: 'copy email address mail contact clipboard',
        badge: 'Clipboard',
        icon: 'copy',
        action: async () => {
          onClose();
          try {
            await navigator.clipboard.writeText(SITE_META.email);
            onNotify(`Email copied to clipboard (${SITE_META.email})`);
          } catch {
            onNotify(`Copy manually: ${SITE_META.email}`);
          }
        },
      },
      {
        id: 'act-github',
        group: 'Quick Actions',
        title: 'Open GitHub',
        subtitle: 'github.com/sivasankaran276',
        keywords: 'open github repositories code profile',
        badge: 'External',
        icon: 'external',
        action: () => {
          onClose();
          window.open(SITE_META.github, '_blank', 'noopener,noreferrer');
        },
      },
    ];

    return [...quickActionItems, ...sectionItems, ...projectItems, ...certificateItems];
  }, [onClose, onNotify, onOpenPdf, onOpenRecruiterView, onSelectProject]);

  const filteredCommands = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return allCommands;
    const tokens = trimmed.split(/\s+/);
    return allCommands.filter((cmd) => {
      const haystack = `${cmd.title} ${cmd.subtitle} ${cmd.group} ${cmd.keywords}`.toLowerCase();
      return tokens.every((token) => haystack.includes(token));
    });
  }, [allCommands, query]);

  const groupedCommands = useMemo(() => {
    const indexMap = new Map<string, number>();
    filteredCommands.forEach((item, idx) => indexMap.set(item.id, idx));

    return GROUP_ORDER.map((group) => ({
      group,
      items: filteredCommands
        .filter((item) => item.group === group)
        .map((item) => ({ item, flatIndex: indexMap.get(item.id) ?? 0 })),
    })).filter((section) => section.items.length > 0);
  }, [filteredCommands]);

  // Reset search & focus input when opened
  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  // Clamp active index when filtering changes
  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  // Keep active row scrolled into view
  useEffect(() => {
    if (!open) return;
    const el = itemRefs.current.get(activeIndex);
    el?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, open]);

  // Keyboard navigation inside open palette
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
        return;
      }
      if (filteredCommands.length === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % filteredCommands.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        filteredCommands[activeIndex]?.action();
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [open, filteredCommands, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Engineer's Command Palette"
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-[10vh] pb-6 backdrop-blur-sm sm:pt-[12vh]"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[74vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 border-b border-[#E5E7EB] bg-[#FAFAFA] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[#6B7280]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, open project, certificate, or action..."
                aria-label="Search portfolio commands"
                className="w-full bg-transparent text-sm text-[#111111] placeholder:text-[#9CA3AF] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="rounded-md p-1 text-[#9CA3AF] transition-colors hover:text-[#111111]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              <kbd className="hidden rounded border border-[#E5E7EB] bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#6B7280] sm:inline-block">
                ESC
              </kbd>
            </div>

            {/* Command List */}
            <div className="overflow-y-auto px-2 py-2.5">
              {groupedCommands.length === 0 ? (
                <div className="px-4 py-10 text-center">
                  <p className="text-sm font-medium text-[#111111]">No matching commands</p>
                  <p className="mt-1 font-mono text-xs text-[#6B7280]">
                    Try searching &ldquo;IntelliPump&rdquo;, &ldquo;DRDO&rdquo;, &ldquo;Resume&rdquo;, or &ldquo;Contact&rdquo;.
                  </p>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {groupedCommands.map(({ group, items }) => (
                    <div key={group}>
                      <div className="px-3 pb-1.5 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#9CA3AF] uppercase">
                        {group}
                      </div>
                      <div className="space-y-0.5">
                        {items.map(({ item, flatIndex }) => {
                          const isActive = flatIndex === activeIndex;
                          return (
                            <button
                              key={item.id}
                              ref={(el) => {
                                if (el) itemRefs.current.set(flatIndex, el);
                                else itemRefs.current.delete(flatIndex);
                              }}
                              type="button"
                              onMouseEnter={() => setActiveIndex(flatIndex)}
                              onClick={() => item.action()}
                              className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                                isActive
                                  ? 'bg-[#F7F7F7] text-[#111111]'
                                  : 'bg-transparent text-[#4B5563] hover:bg-[#FAFAFA]'
                              }`}
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <span
                                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                                    isActive
                                      ? 'border-[#D1D5DB] bg-white shadow-2xs'
                                      : 'border-[#ECEEEF] bg-[#FAFAFA]'
                                  }`}
                                >
                                  <CommandIcon type={item.icon} active={isActive} />
                                </span>
                                <div className="min-w-0">
                                  <p className="truncate text-[13.5px] font-semibold text-[#111111]">
                                    {item.title}
                                  </p>
                                  <p className="truncate text-xs text-[#6B7280]">{item.subtitle}</p>
                                </div>
                              </div>

                              <div className="flex shrink-0 items-center gap-2">
                                {item.badge && (
                                  <span
                                    className={`hidden rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium sm:inline-block ${
                                      isActive
                                        ? 'border-[#D1D5DB] bg-white text-[#111111]'
                                        : 'border-[#ECEEEF] bg-[#FAFAFA] text-[#6B7280]'
                                    }`}
                                  >
                                    {item.badge}
                                  </span>
                                )}
                                <ArrowRight
                                  className={`h-3.5 w-3.5 transition-all ${
                                    isActive
                                      ? 'translate-x-0 text-[#C26D3A] opacity-100'
                                      : '-translate-x-1 opacity-0'
                                  }`}
                                />
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Minimalist Footer Hints */}
            <div className="flex items-center justify-between border-t border-[#E5E7EB] bg-[#FAFAFA] px-4 py-2.5 font-mono text-[10px] text-[#6B7280]">
              <div className="flex items-center gap-3">
                <span>
                  <kbd className="rounded border border-[#E5E7EB] bg-white px-1 py-0.5 text-[#111111]">
                    ↑↓
                  </kbd>{' '}
                  Navigate
                </span>
                <span>
                  <kbd className="rounded border border-[#E5E7EB] bg-white px-1 py-0.5 text-[#111111]">
                    ↵
                  </kbd>{' '}
                  Open
                </span>
              </div>
              <span className="text-[#9CA3AF]">SG · Command Palette</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
