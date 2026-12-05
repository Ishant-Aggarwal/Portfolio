import { useState, useEffect } from 'react';
import { ArrowUpRight, Sparkles, Terminal } from 'lucide-react';
import { PORTFOLIO, type AccentTheme } from '../data/portfolio';
import { InteractiveTerminal } from './InteractiveTerminal';

interface HeroProps {
  onAccentChange: (theme: AccentTheme) => void;
  onOpenPalette: () => void;
}

export function Hero({ onAccentChange, onOpenPalette }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PORTFOLIO.profile.roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const jumpTo = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-4 pb-12 pt-24 sm:px-6 md:pb-16 md:pt-28"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Kinetic Typography & CTA */}
        <div className="lg:col-span-7">
          {/* Availability Pill */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-pulse-ring bg-accent absolute inline-flex h-full w-full rounded-full opacity-75" />
              <span className="bg-accent relative inline-flex h-2.5 w-2.5 rounded-full" />
            </span>
            <span className="font-mono text-xs text-zinc-200">
              {PORTFOLIO.profile.availability}
            </span>
          </div>

          {/* Rotating Role Tag */}
          <div className="mb-4 flex items-center gap-2 font-mono text-sm text-accent">
            <Sparkles className="h-4 w-4" />
            <span key={roleIndex} className="transition-opacity duration-300">
              {PORTFOLIO.profile.roles[roleIndex]}
            </span>
          </div>

          {/* Bold Display Headline */}
          <h1 className="font-display text-4xl font-extrabold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-[64px]">
            {PORTFOLIO.profile.headlinePrefix}{' '}
            <span className="text-accent relative inline-block">
              {PORTFOLIO.profile.headlineHighlight}
              <span
                aria-hidden="true"
                className="bg-accent/25 absolute -bottom-1 left-0 h-2 w-full -skew-x-12 rounded-sm blur-[1px]"
              />
            </span>{' '}
            {PORTFOLIO.profile.headlineSuffix}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {PORTFOLIO.profile.bio}
          </p>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="bg-accent shadow-accent-glow group inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>Explore Selected Work</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={onOpenPalette}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-zinc-100 transition-all hover:border-white/30 hover:bg-white/10 cursor-pointer"
            >
              <Terminal className="h-4 w-4 text-accent" />
              <span>Quick Actions (Ctrl K)</span>
            </button>
          </div>

          {/* Metrics Row */}
          <div className="mt-7 grid grid-cols-3 gap-4 border-t border-white/10 pt-5">
            {PORTFOLIO.profile.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs leading-snug text-zinc-400 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Interactive Terminal */}
        <div className="lg:col-span-5">
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-3xl opacity-30 blur-2xl"
              style={{
                background:
                  'radial-gradient(circle at 30% 20%, var(--accent), transparent 65%)',
              }}
            />
            <InteractiveTerminal onAccentChange={onAccentChange} onJumpTo={jumpTo} />
          </div>
        </div>
      </div>
    </section>
  );
}
