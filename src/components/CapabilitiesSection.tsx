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
        <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl">
          Analytical craft meets{' '}
          <span className="font-serif text-accent font-normal italic">visual design.</span>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
          Combining C/C++ problem solving, AI &amp; Data Science coursework, Unity 2D development, and collaborative team execution.
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {PORTFOLIO.capabilities.map((cap, idx) => {
          const Icon = ICONS[idx % ICONS.length];
          const isDarkContrast = idx === 1;

          return (
            <div
              key={cap.id}
              className={`group relative overflow-hidden rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-0.5 ${
                isDarkContrast
                  ? 'border-zinc-900 bg-[#10121a] text-white shadow-xl shadow-zinc-900/15'
                  : 'border-zinc-900/10 bg-white text-zinc-900 shadow-sm hover:border-accent hover:shadow-lg'
              }`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-20"
                style={{ backgroundColor: 'var(--accent)' }}
              />

              <div className="flex items-center justify-between gap-4">
                <span
                  className={`font-mono text-xs ${
                    isDarkContrast ? 'text-zinc-400' : 'text-zinc-500'
                  }`}
                >
                  {cap.label}
                </span>
                <span className="border-accent bg-accent-soft rounded-full border px-3 py-1 font-mono text-[11px] font-semibold text-accent">
                  {cap.metric}
                </span>
              </div>

              <div className="mt-5 flex items-start gap-4">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border text-accent transition-transform duration-300 group-hover:scale-110 ${
                    isDarkContrast
                      ? 'border-white/15 bg-white/5'
                      : 'border-zinc-900/10 bg-[#f6f4ef]'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    className={`font-display text-xl font-bold ${
                      isDarkContrast ? 'text-white' : 'text-zinc-950'
                    }`}
                  >
                    {cap.title}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isDarkContrast ? 'text-zinc-300' : 'text-zinc-600'
                    }`}
                  >
                    {cap.description}
                  </p>
                </div>
              </div>

              <div
                className={`mt-6 flex flex-wrap gap-1.5 border-t pt-4 ${
                  isDarkContrast ? 'border-white/10' : 'border-zinc-900/8'
                }`}
              >
                {cap.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-full px-2.5 py-1 font-mono text-[11px] ${
                      isDarkContrast
                        ? 'bg-white/[0.06] text-zinc-200'
                        : 'bg-[#f6f4ef] text-zinc-700'
                    }`}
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
