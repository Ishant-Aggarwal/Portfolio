import { useState } from 'react';
import { GraduationCap, MapPin } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';

export function ExperienceSection() {
  const [selectedId, setSelectedId] = useState(PORTFOLIO.background[0].id);
  const activeItem =
    PORTFOLIO.background.find((item) => item.id === selectedId) ?? PORTFOLIO.background[0];

  return (
    <section id="education" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <div>
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
          04 // Education, Anchoring &amp; Leadership
        </p>
        <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#f6f3ec] sm:text-5xl">
          Academics, stage &amp;{' '}
          <span className="font-serif text-accent font-normal italic">leadership.</span>
        </h2>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        {/* Left Selector */}
        <div
          className="flex flex-col gap-2.5 lg:col-span-5"
          role="tablist"
          aria-label="Education and leadership highlights"
        >
          {PORTFOLIO.background.map((item) => {
            const active = item.id === activeItem.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(item.id)}
                className={`rounded-2xl border p-4 text-left backdrop-blur-md transition-all cursor-pointer ${
                  active
                    ? 'border-accent bg-accent-soft shadow-lg'
                    : 'border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-accent">{item.period}</span>
                  <span className="font-mono text-[11px] text-zinc-400">{item.location}</span>
                </div>
                <p className="font-display mt-1.5 text-lg font-bold text-[#f6f3ec]">
                  {item.title}
                </p>
                <p className="text-sm text-zinc-300">{item.organization}</p>
              </button>
            );
          })}
        </div>

        {/* Right Detail Panel */}
        <div className="rounded-3xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-md sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#f6f3ec]">
                {activeItem.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-accent">{activeItem.organization}</p>
              <div className="mt-2 flex flex-wrap items-center gap-4 font-mono text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="h-3.5 w-3.5 text-accent" />
                  {activeItem.period}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-accent" />
                  {activeItem.location}
                </span>
              </div>
            </div>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-zinc-200 sm:text-base">
            {activeItem.summary}
          </p>

          <ul className="mt-6 space-y-3">
            {activeItem.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
              >
                <span className="bg-accent mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-2 border-t border-white/10 pt-5">
            {activeItem.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-xs text-zinc-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
