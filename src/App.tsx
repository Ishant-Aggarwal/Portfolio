import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { PORTFOLIO, type AccentTheme, type ProjectItem } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TechMarquee } from './components/TechMarquee';
import { ProjectsSection } from './components/ProjectsSection';
import { PhotographySection } from './components/PhotographySection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { ProjectModal } from './components/ProjectModal';
import { CommandPalette } from './components/CommandPalette';
import { CursorHueAura } from './components/CursorHueAura';
import { InteractiveCat } from './components/InteractiveCat';
import { LunarBackdrop, LunarDivider } from './components/LunarElements';

export function App() {
  const [accent, setAccent] = useState<AccentTheme>('terracotta');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [hueEnabled, setHueEnabled] = useState(true);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    document.documentElement.dataset.accent = accent;
  }, [accent]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="bg-creative-canvas relative isolate min-h-screen text-[#f6f3ec]">
      <LunarBackdrop />
      {hueEnabled && <CursorHueAura />}

      <Navbar
        accent={accent}
        onAccentChange={setAccent}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main className="relative z-10">
        <Hero onAccentChange={setAccent} onOpenPalette={() => setPaletteOpen(true)} />
        <TechMarquee />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <LunarDivider />
        <PhotographySection />
        <LunarDivider />
        <CapabilitiesSection />
        <ExperienceSection />
        <ContactSection />
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-[#0d0b14]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-zinc-400 sm:flex-row sm:px-6">
          <p className="font-mono">
            © {new Date().getFullYear()} {PORTFOLIO.profile.name} · Engineering &amp; Visuals (
            {PORTFOLIO.profile.instaHandle})
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-mono text-zinc-300 transition-colors hover:text-accent"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>

      <InteractiveCat />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onAccentChange={setAccent}
        onSelectProject={setSelectedProject}
        hueEnabled={hueEnabled}
        onToggleHue={() => setHueEnabled((prev) => !prev)}
      />
    </div>
  );
}

export default App;
