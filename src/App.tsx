import { useState } from 'react';
import type { ProjectItem } from './data/portfolio';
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

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedPdf, setSelectedPdf] = useState<PdfDocumentPreview | null>(null);

  return (
    <div className="min-h-screen bg-white text-[#222222]">
      <Navbar />

      <main>
        <HeroSplit />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <AboutSkillsSection />
        <ExperienceTimeline onOpenPdf={setSelectedPdf} />
        <AchievementsSection onOpenPdf={setSelectedPdf} />
        <ContactSection />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <PdfPreviewModal
        document={selectedPdf}
        onClose={() => setSelectedPdf(null)}
      />
    </div>
  );
}
