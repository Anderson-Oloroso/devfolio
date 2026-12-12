import { useEffect, useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { useGitHubSync } from './hooks/useGitHubSync';
import { Navbar } from './components/layout/Navbar';
import { CommandPalette } from './components/layout/CommandPalette';
import { Footer } from './components/layout/Footer';
import { ScrollProgressSpine } from './components/ui/ScrollProgressSpine';
import { TechMarqueeRibbon } from './components/ui/TechMarqueeRibbon';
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
      <ScrollProgressSpine />
      <Navbar onOpenCommandPalette={() => setCommandOpen(true)} />

      <main id="main-content">
        <HeroSection
          githubSync={githubSync}
          onOpenCommandPalette={() => setCommandOpen(true)}
        />
        <TechMarqueeRibbon />
        <ArchitectureSection onSelectProofFilter={setProofKeyword} />
        <ProjectsSection
          githubSync={githubSync}
          externalSearchKeyword={proofKeyword}
          onClearExternalKeyword={() => setProofKeyword('')}
        />
        <CareerSection />
        <LifeSection />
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
