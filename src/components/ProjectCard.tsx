import { useState, type MouseEvent } from 'react';
import { ArrowUpRight, Code2, ExternalLink, Layers } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  onInspect: (project: ProjectItem) => void;
}

function ProjectArtwork({ project }: { project: ProjectItem }) {
  const { primary, secondary, pattern } = project.visualTheme;

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-white/10 bg-[#080a10]">
      <div
        className="absolute inset-0 opacity-30 transition-opacity duration-500 group-hover:opacity-50"
        style={{
          background: `radial-gradient(circle at 20% 25%, ${primary}38, transparent 55%), radial-gradient(circle at 85% 80%, ${secondary}33, transparent 55%)`,
        }}
      />

      {pattern === 'nodes' && (
        <svg viewBox="0 0 400 180" className="h-full w-full opacity-85">
          <g stroke={primary} strokeOpacity="0.35" strokeWidth="1.5" fill="none">
            <path d="M40 120 Q 120 35, 205 90 T 360 55" />
            <path d="M40 60 Q 130 140, 225 75 T 360 130" stroke={secondary} />
          </g>
          {[
            { cx: 40, cy: 120, c: primary },
            { cx: 125, cy: 64, c: primary },
            { cx: 205, cy: 90, c: secondary },
            { cx: 290, cy: 68, c: primary },
            { cx: 360, cy: 55, c: secondary },
            { cx: 225, cy: 75, c: secondary },
          ].map((node, i) => (
            <g key={i}>
              <circle cx={node.cx} cy={node.cy} r="10" fill={node.c} fillOpacity="0.16" />
              <circle cx={node.cx} cy={node.cy} r="4" fill={node.c} />
            </g>
          ))}
        </svg>
      )}

      {pattern === 'grid' && (
        <svg viewBox="0 0 400 180" className="h-full w-full opacity-85">
          <defs>
            <pattern id={`grid-${project.id}`} width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="400" height="180" fill={`url(#grid-${project.id})`} />
          <rect x="64" y="34" width="272" height="112" rx="12" fill="#0d111a" stroke={primary} strokeOpacity="0.55" />
          <rect x="82" y="52" width="120" height="10" rx="5" fill={primary} fillOpacity="0.85" />
          <rect x="82" y="76" width="236" height="18" rx="6" fill="rgba(255,255,255,0.08)" />
          <rect x="82" y="104" width="180" height="18" rx="6" fill={secondary} fillOpacity="0.22" />
        </svg>
      )}

      {pattern === 'waves' && (
        <svg viewBox="0 0 400 180" className="h-full w-full opacity-90">
          {[0, 1, 2, 3, 4].map((idx) => (
            <path
              key={idx}
              d={`M 0 ${70 + idx * 14} C 100 ${30 + idx * 10}, 240 ${135 - idx * 8}, 400 ${65 + idx * 12}`}
              fill="none"
              stroke={idx % 2 === 0 ? primary : secondary}
              strokeOpacity={0.6 - idx * 0.08}
              strokeWidth="2"
            />
          ))}
          <circle cx="315" cy="52" r="22" fill={primary} fillOpacity="0.16" stroke={primary} strokeOpacity="0.5" />
        </svg>
      )}

      {pattern === 'terminal' && (
        <div className="flex h-full flex-col justify-between p-4 pt-12 font-mono text-[11px]">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: primary }} />
              {project.caseStudy.snippet.filename}
            </span>
            <span style={{ color: secondary }}>O(V + E)</span>
          </div>
          <div className="space-y-1 text-zinc-300">
            <p>
              <span style={{ color: secondary }}>queue</span>&lt;int&gt; q; visited[s] = true;
            </p>
            <p>
              <span style={{ color: primary }}>while</span> (!q.empty()) traverse(adj);
            </p>
            <p className="text-zinc-500">// trees, hashing &amp; graph analysis</p>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-3/4 rounded-full" style={{ backgroundColor: primary }} />
          </div>
        </div>
      )}

      {/* Top Overlay Badges */}
      <div className="absolute left-3 top-3 flex items-center gap-2">
        <span className="rounded-md border border-white/15 bg-[#090b10]/85 px-2.5 py-1 font-mono text-[10px] font-medium text-zinc-200 backdrop-blur">
          {project.category}
        </span>
      </div>
      <div className="absolute right-3 top-3">
        <span className="rounded-md border border-white/10 bg-[#090b10]/85 px-2 py-1 font-mono text-[10px] text-zinc-400 backdrop-blur">
          {project.year}
        </span>
      </div>
    </div>
  );
}

export function ProjectCard({ project, onInspect }: ProjectCardProps) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - y) * 7,
      rotateY: (x - 0.5) * 7,
      glowX: x * 100,
      glowY: y * 100,
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
      }}
      className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0e1017]/90 p-5 transition-transform duration-200 ease-out hover:border-white/25"
    >
      {/* Dynamic cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(420px circle at ${tilt.glowX}% ${tilt.glowY}%, rgb(var(--accent-rgb) / 0.12), transparent 60%)`,
        }}
      />

      <div className="relative z-10">
        <ProjectArtwork project={project} />

        <div className="mt-5 flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-bold tracking-tight text-white transition-colors group-hover:text-accent">
              {project.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">{project.tagline}</p>
          </div>
        </div>

        {/* Metric Badge */}
        <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-zinc-200">
          <Layers className="h-3.5 w-3.5 text-accent" />
          <span>{project.metrics}</span>
        </div>

        {/* Tech Stack Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="relative z-10 mt-6 flex items-center justify-between border-t border-white/8 pt-4">
        <button
          type="button"
          onClick={() => onInspect(project)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-opacity hover:opacity-80 cursor-pointer"
        >
          <span>Inspect Details</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} GitHub profile`}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
            >
              <Code2 className="h-4 w-4" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} live demo`}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
