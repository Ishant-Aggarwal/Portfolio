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

export function App() {
  const [accent, setAccent] = useState<AccentTheme>('lime');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [pointer, setPointer] = useState({ x: 50, y: 20 });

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

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const x = Math.round((e.clientX / window.innerWidth) * 100);
      const y = Math.round((e.clientY / window.innerHeight) * 100);
      setPointer({ x, y });
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  return (
    <div className="bg-architect-grid relative min-h-screen text-zinc-100">
      {/* Ambient interactive background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(680px circle at ${pointer.x}% ${pointer.y}%, rgb(var(--accent-rgb) / 0.08), transparent 60%)`,
        }}
      />

      <Navbar
        accent={accent}
        onAccentChange={setAccent}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main className="relative z-10">
        <Hero onAccentChange={setAccent} onOpenPalette={() => setPaletteOpen(true)} />
        <TechMarquee />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <PhotographySection />
        <CapabilitiesSection />
        <ExperienceSection />
        <ContactSection />
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-[#06070b]/90">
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

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onAccentChange={setAccent}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}

export default App;
