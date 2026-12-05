import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const copyCode = async () => {
    await navigator.clipboard.writeText(project.caseStudy.snippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0d1018] p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-accent">
              <span>{project.category}</span>
              <span className="text-zinc-600">•</span>
              <span>{project.year}</span>
              <span className="text-zinc-600">•</span>
              <span className="text-zinc-300">{project.metrics}</span>
            </div>
            <h3
              id="modal-project-title"
              className="font-display mt-2 text-2xl font-bold text-white sm:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-zinc-300">{project.tagline}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Goal &amp; Context
              </p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                {project.caseStudy.problem}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Approach &amp; Design
              </p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                {project.caseStudy.architecture}
              </p>
            </div>
          </div>

          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Key Contributions
            </p>
            <ul className="mt-3 space-y-2">
              {project.caseStudy.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <span className="bg-accent mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Code Snippet */}
          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#07090e]">
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
              <span className="font-mono text-xs text-zinc-300">
                {project.caseStudy.snippet.filename}
              </span>
              <button
                type="button"
                onClick={copyCode}
                className="inline-flex items-center gap-1.5 rounded-md bg-white/8 px-2.5 py-1 font-mono text-[11px] text-zinc-200 hover:bg-white/15 cursor-pointer"
              >
                {copied ? <Check className="h-3 w-3 text-accent" /> : <Copy className="h-3 w-3" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-zinc-200">
              <code>{project.caseStudy.snippet.code}</code>
            </pre>
          </div>

          {/* Outcome Banner */}
          <div className="border-accent bg-accent-soft rounded-xl border px-4 py-3">
            <p className="font-mono text-xs font-semibold text-accent">OUTCOME</p>
            <p className="mt-1 text-sm font-medium text-white">{project.caseStudy.impact}</p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-zinc-200 hover:bg-white/10"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-accent inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
