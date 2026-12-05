import { useState } from 'react';
import { PORTFOLIO, type ProjectCategory, type ProjectItem } from '../data/portfolio';
import { ProjectCard } from './ProjectCard';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: readonly ('All' | ProjectCategory)[] = [
  'All',
  'Systems & Product',
  'Game Dev',
  'Algorithms & DSA',
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? PORTFOLIO.projects
      : PORTFOLIO.projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
            01 // Selected Projects
          </p>
          <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#f6f3ec] sm:text-5xl">
            Projects &amp;{' '}
            <span className="font-serif text-accent font-normal italic">builds.</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Hover cards for tactile 3D tilt, filter by domain, or inspect architecture and code highlights.
          </p>
        </div>

        {/* Frosted Filter Tabs */}
        <div
          className="flex flex-wrap gap-1 rounded-full border border-white/12 bg-white/[0.04] p-1 backdrop-blur-md"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((category) => {
            const count =
              category === 'All'
                ? PORTFOLIO.projects.length
                : PORTFOLIO.projects.filter((p) => p.category === category).length;
            const active = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 font-mono text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-accent font-bold shadow-sm'
                    : 'text-zinc-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span>{category}</span>
                <span className={`text-[10px] ${active ? 'opacity-85' : 'text-zinc-500'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} onInspect={onSelectProject} />
        ))}
      </div>
    </section>
  );
}
