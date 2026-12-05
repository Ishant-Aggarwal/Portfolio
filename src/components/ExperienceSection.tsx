import { useState } from 'react';
import { Briefcase, MapPin } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';

export function ExperienceSection() {
  const [selectedId, setSelectedId] = useState(PORTFOLIO.experience[0].id);
  const activeRole =
    PORTFOLIO.experience.find((item) => item.id === selectedId) ?? PORTFOLIO.experience[0];

  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <div>
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
          03 // Experience
        </p>
        <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Where I&apos;ve shipped impact.
        </h2>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        {/* Left Role Selector */}
        <div className="flex flex-col gap-2.5 lg:col-span-5" role="tablist" aria-label="Work experience roles">
          {PORTFOLIO.experience.map((exp) => {
            const active = exp.id === activeRole.id;
            return (
              <button
                key={exp.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(exp.id)}
                className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                  active
                    ? 'border-accent bg-accent-soft shadow-lg'
                    : 'border-white/10 bg-[#0d1018]/70 hover:border-white/20 hover:bg-white/[0.04]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-accent">{exp.period}</span>
                  <span className="font-mono text-[11px] text-zinc-400">{exp.location}</span>
                </div>
                <p className="font-display mt-1.5 text-lg font-bold text-white">{exp.company}</p>
                <p className="text-sm text-zinc-300">{exp.role}</p>
              </button>
            );
          })}
        </div>

        {/* Right Detail Panel */}
        <div className="rounded-2xl border border-white/12 bg-[#0d1018]/90 p-6 sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                {activeRole.role}{' '}
                <span className="text-accent">@ {activeRole.company}</span>
              </h3>
              <div className="mt-2 flex flex-wrap items-center gap-4 font-mono text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <Briefcase className="h-3.5 w-3.5 text-accent" />
                  {activeRole.period}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-accent" />
                  {activeRole.location}
                </span>
              </div>
            </div>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-zinc-200 sm:text-base">
            {activeRole.summary}
          </p>

          <ul className="mt-6 space-y-3">
            {activeRole.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300">
                <span className="bg-accent mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-2 border-t border-white/10 pt-5">
            {activeRole.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
