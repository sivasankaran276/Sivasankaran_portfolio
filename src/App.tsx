import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import type { InstitutionalProofItem, ProjectItem } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { HeroSplit } from './components/HeroSplit';
import { InstitutionalProofStrip } from './components/InstitutionalProofStrip';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { AboutSkillsSection } from './components/AboutSkillsSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { AchievementsSection } from './components/AchievementsSection';
import { PdfPreviewModal, type PdfDocumentPreview } from './components/PdfPreviewModal';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { ChapterRail } from './components/ChapterRail';
import { RecruiterDrawer } from './components/RecruiterDrawer';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedPdf, setSelectedPdf] = useState<PdfDocumentPreview | null>(null);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [recruiterDrawerOpen, setRecruiterDrawerOpen] = useState(false);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [globalToast, setGlobalToast] = useState<string | null>(null);

  const highlightTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showGlobalToast = useCallback((message: string) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setGlobalToast(message);
    toastTimerRef.current = window.setTimeout(() => {
      setGlobalToast(null);
    }, 3200);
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
      if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleNavigateTarget = useCallback(
    (targetId: string, section: 'experience' | 'certificates') => {
      setHighlightedId(targetId);
      if (highlightTimerRef.current) {
        window.clearTimeout(highlightTimerRef.current);
      }

      // Small delay ensures AchievementsSection resets filter to 'All' before scrolling if needed
      window.setTimeout(() => {
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          const fallbackSection = document.getElementById(section);
          fallbackSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);

      highlightTimerRef.current = window.setTimeout(() => {
        setHighlightedId((current) => (current === targetId ? null : current));
      }, 2400);
    },
    []
  );

  const handleSelectInstitution = useCallback(
    (item: InstitutionalProofItem) => {
      handleNavigateTarget(item.targetId, item.section);
    },
    [handleNavigateTarget]
  );

  return (
    <div className="min-h-screen bg-white text-[#222222]">
      <Navbar />
      <ChapterRail />

      <main>
        <HeroSplit />
        <InstitutionalProofStrip onSelectInstitution={handleSelectInstitution} />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <AboutSkillsSection
          onSelectProject={setSelectedProject}
          onNavigateTarget={handleNavigateTarget}
          onOpenRecruiterView={() => setRecruiterDrawerOpen(true)}
        />
        <ExperienceTimeline onOpenPdf={setSelectedPdf} highlightedId={highlightedId} />
        <AchievementsSection onOpenPdf={setSelectedPdf} highlightedId={highlightedId} />
        <ContactSection />
      </main>

      <Footer onOpenRecruiterView={() => setRecruiterDrawerOpen(true)} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <PdfPreviewModal
        document={selectedPdf}
        onClose={() => setSelectedPdf(null)}
      />

      <RecruiterDrawer
        open={recruiterDrawerOpen}
        onClose={() => setRecruiterDrawerOpen(false)}
        onSelectProject={(proj) => {
          setSelectedPdf(null);
          setSelectedProject(proj);
        }}
        onOpenPdf={(doc) => {
          setSelectedProject(null);
          setSelectedPdf(doc);
        }}
        onNotify={showGlobalToast}
      />

      <CommandPalette
        open={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onSelectProject={(proj) => {
          setSelectedPdf(null);
          setRecruiterDrawerOpen(false);
          setSelectedProject(proj);
        }}
        onOpenPdf={(doc) => {
          setSelectedProject(null);
          setRecruiterDrawerOpen(false);
          setSelectedPdf(doc);
        }}
        onOpenRecruiterView={() => {
          setSelectedProject(null);
          setSelectedPdf(null);
          setRecruiterDrawerOpen(true);
        }}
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
    </div>
  );
}
