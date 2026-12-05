import { Cpu, Gamepad2, Sparkles, Users } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';

const ICONS = [Cpu, Sparkles, Gamepad2, Users];

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
          03 // Skills &amp; Foundations
        </p>
        <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#f6f3ec] sm:text-5xl">
          Analytical craft meets{' '}
          <span className="font-serif text-accent font-normal italic">visual design.</span>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
          Combining C/C++ problem solving, AI &amp; Data Science coursework, Unity 2D development, and collaborative team execution.
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {PORTFOLIO.capabilities.map((cap, idx) => {
          const Icon = ICONS[idx % ICONS.length];

          return (
            <div
              key={cap.id}
              className="group relative overflow-hidden rounded-3xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-white/[0.06]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-25"
                style={{ backgroundColor: 'var(--accent)' }}
              />

              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-zinc-400">{cap.label}</span>
                <span className="border-accent bg-accent-soft rounded-full border px-3 py-1 font-mono text-[11px] font-semibold text-accent">
                  {cap.metric}
                </span>
              </div>

              <div className="mt-5 flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.05] text-accent transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#f6f3ec]">{cap.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">{cap.description}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                {cap.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
