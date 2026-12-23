import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { CheckCircle2 } from 'lucide-react';
import { CREDENTIALS, EXPERIENCES, PROJECTS, type ProjectItem } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { HeroSplit } from './components/HeroSplit';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { AboutSkillsSection } from './components/AboutSkillsSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { AchievementsSection } from './components/AchievementsSection';
import { PdfPreviewModal, type PdfDocumentPreview } from './components/PdfPreviewModal';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';

interface ActiveModalState {
  project: ProjectItem | null;
  pdf: PdfDocumentPreview | null;
}

function resolveDeepLinkFromSearch(search: string): ActiveModalState {
  const params = new URLSearchParams(search);
  const projectId = params.get('project');
  if (projectId) {
    const foundProject = PROJECTS.find((p) => p.id === projectId) ?? null;
    if (foundProject) {
      return { project: foundProject, pdf: null };
    }
  }

  const certId = params.get('cert');
  if (certId) {
    const foundCred = CREDENTIALS.find((c) => c.id === certId && Boolean(c.certificateUrl));
    if (foundCred && foundCred.certificateUrl) {
      return {
        project: null,
        pdf: {
          id: foundCred.id,
          title: foundCred.title,
          url: foundCred.certificateUrl,
          subtitle: foundCred.issuer,
          credentialId: foundCred.credentialId,
        },
      };
    }

    const foundExp = EXPERIENCES.find((e) => e.id === certId);
    if (foundExp) {
      return {
        project: null,
        pdf: {
          id: `cred-${foundExp.id}`,
          title: foundExp.certificateTitle,
          url: foundExp.certificateUrl,
          subtitle: `${foundExp.organization} · ${foundExp.period}`,
          credentialId: foundExp.credentialId,
        },
      };
    }
  }

  return { project: null, pdf: null };
}

export default function App() {
  const [modalState, setModalState] = useState<ActiveModalState>(() =>
    typeof window !== 'undefined'
      ? resolveDeepLinkFromSearch(window.location.search)
      : { project: null, pdf: null }
  );
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [globalToast, setGlobalToast] = useState<string | null>(null);

  const selectedProject = modalState.project;
  const selectedPdf = modalState.pdf;

  const isModalOpenRef = useRef(Boolean(selectedProject || selectedPdf));
  isModalOpenRef.current = Boolean(selectedProject || selectedPdf);

  const toastTimerRef = useRef<number | null>(null);

  const openProject = useCallback((project: ProjectItem) => {
    const nextUrl = `/?project=${encodeURIComponent(project.id)}`;
    if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
      if (isModalOpenRef.current) {
        window.history.replaceState({ modal: 'project', id: project.id }, '', nextUrl);
      } else {
        window.history.pushState({ modal: 'project', id: project.id }, '', nextUrl);
      }
    }
    setModalState({ project, pdf: null });
  }, []);

  const openPdf = useCallback((doc: PdfDocumentPreview) => {
    if (doc.id) {
      const nextUrl = `/?cert=${encodeURIComponent(doc.id)}`;
      if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
        if (isModalOpenRef.current) {
          window.history.replaceState({ modal: 'cert', id: doc.id }, '', nextUrl);
        } else {
          window.history.pushState({ modal: 'cert', id: doc.id }, '', nextUrl);
        }
      }
    }
    setModalState({ project: null, pdf: doc });
  }, []);

  const closeModals = useCallback(() => {
    setModalState({ project: null, pdf: null });
    if (window.location.search) {
      window.history.replaceState(null, '', '/');
    }
  }, []);

  const showGlobalToast = useCallback((message: string) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setGlobalToast(message);
    toastTimerRef.current = window.setTimeout(() => {
      setGlobalToast(null);
    }, 3200);
  }, []);

  // Sync browser Back / Forward navigation with modal state
  useEffect(() => {
    const handlePopState = () => {
      setModalState(resolveDeepLinkFromSearch(window.location.search));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#222222]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-[#111111] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <HeroSplit />
        <ProjectsSection onSelectProject={openProject} />
        <AboutSkillsSection />
        <ExperienceTimeline onOpenPdf={openPdf} />
        <AchievementsSection onOpenPdf={openPdf} />
        <ContactSection />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={closeModals}
      />

      <PdfPreviewModal
        document={selectedPdf}
        onClose={closeModals}
      />

      <CommandPalette
        open={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onSelectProject={openProject}
        onOpenPdf={openPdf}
        onNotify={showGlobalToast}
      />

      {/* Global Toast for Command Palette Actions */}
      <AnimatePresence>
        {globalToast && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            role="status"
            aria-live="polite"
            className="fixed right-5 bottom-5 z-50 flex max-w-md items-center gap-2.5 rounded-xl border border-neutral-800 bg-[#111111] px-4 py-3 text-xs font-medium text-white shadow-2xl"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2DD4BF]" />
            <span className="text-neutral-100">{globalToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <Analytics />
      <SpeedInsights />
      </div>
    </MotionConfig>
  );
}
