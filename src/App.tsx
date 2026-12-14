import { useEffect, useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { useGitHubSync } from './hooks/useGitHubSync';
import { Navbar } from './components/layout/Navbar';
import { CommandPalette } from './components/layout/CommandPalette';
import { Footer } from './components/layout/Footer';
import { ScrollProgressSpine } from './components/ui/ScrollProgressSpine';
import { TechMarqueeRibbon } from './components/ui/TechMarqueeRibbon';
import { AmbientAtelierBackdrop } from './components/ui/AmbientAtelierBackdrop';
import { ScrollWorkstationRig } from './components/canvas/ScrollWorkstationRig';
import { SectionBridgeDivider } from './components/ui/SectionBridgeDivider';
import { HeroSection } from './components/sections/HeroSection';
import { ArchitectureSection } from './components/sections/ArchitectureSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { CareerSection } from './components/sections/CareerSection';
import { LifeSection } from './components/sections/LifeSection';
import { ContactSection } from './components/sections/ContactSection';

function DevFolioShell() {
  const githubSync = useGitHubSync();
  const [commandOpen, setCommandOpen] = useState(false);
  const [proofKeyword, setProofKeyword] = useState('');

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="bg-architectural-grid relative min-h-screen">
      <AmbientAtelierBackdrop />
      <ScrollWorkstationRig />
      <ScrollProgressSpine />
      <Navbar onOpenCommandPalette={() => setCommandOpen(true)} />

      <main id="main-content" className="relative z-10">
        <HeroSection
          githubSync={githubSync}
          onOpenCommandPalette={() => setCommandOpen(true)}
        />
        <TechMarqueeRibbon />
        <SectionBridgeDivider accent="amber" />
        <ArchitectureSection onSelectProofFilter={setProofKeyword} />
        <SectionBridgeDivider accent="jade" />
        <ProjectsSection
          githubSync={githubSync}
          externalSearchKeyword={proofKeyword}
          onClearExternalKeyword={() => setProofKeyword('')}
        />
        <SectionBridgeDivider accent="azure" />
        <CareerSection />
        <SectionBridgeDivider accent="amber" />
        <LifeSection />
        <SectionBridgeDivider accent="jade" />
        <ContactSection />
      </main>

      <Footer />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
      />
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <DevFolioShell />
      </LanguageProvider>
    </ThemeProvider>
  );
}
