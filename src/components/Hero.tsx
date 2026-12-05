import { useState, useEffect } from 'react';
import { ArrowUpRight, Camera, Heart, Sparkles } from 'lucide-react';
import { PORTFOLIO, type AccentTheme } from '../data/portfolio';

interface HeroProps {
  onAccentChange: (theme: AccentTheme) => void;
  onOpenPalette: () => void;
}

const FEATURED_FRAMES = PORTFOLIO.photography.slice(0, 3);

export function Hero({ onOpenPalette }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PORTFOLIO.profile.roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const frameTimer = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % FEATURED_FRAMES.length);
    }, 4500);
    return () => clearInterval(frameTimer);
  }, []);

  const activeFrame = FEATURED_FRAMES[frameIndex];

  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-4 pb-12 pt-24 sm:px-6 md:pb-16 md:pt-28"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Editorial Typography & CTA */}
        <div className="lg:col-span-7">
          {/* Availability Pill */}
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-ring bg-accent absolute inline-flex h-full w-full rounded-full opacity-75" />
              <span className="bg-accent relative inline-flex h-2 w-2 rounded-full" />
            </span>
            <span className="font-mono text-xs text-zinc-200">
              {PORTFOLIO.profile.availability}
            </span>
          </div>

          {/* Rotating Role Tag */}
          <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
            <Sparkles className="h-3.5 w-3.5" />
            <span key={roleIndex} className="transition-opacity duration-300">
              {PORTFOLIO.profile.roles[roleIndex]}
            </span>
          </div>

          {/* Editorial Mixed-Typeface Headline */}
          <h1 className="font-display text-4xl font-extrabold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-[62px]">
            {PORTFOLIO.profile.headlinePrefix}{' '}
            <span className="font-serif text-accent relative inline-block font-normal italic tracking-normal sm:text-[68px] lg:text-[72px]">
              {PORTFOLIO.profile.headlineHighlight}
              <span
                aria-hidden="true"
                className="bg-accent/30 absolute -bottom-0.5 left-0 h-[3px] w-full rounded-full"
              />
            </span>{' '}
            {PORTFOLIO.profile.headlineSuffix}
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            {PORTFOLIO.profile.bio}
          </p>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="bg-accent shadow-accent-glow group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>View Work</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="#photography"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-zinc-100 transition-all hover:border-accent hover:bg-white/10"
            >
              <Camera className="h-4 w-4 text-accent" />
              <span>@picsbyishant</span>
            </a>

            <button
              type="button"
              onClick={onOpenPalette}
              className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-3 font-mono text-xs text-zinc-300 transition-colors hover:border-white/25 hover:text-white sm:inline-flex cursor-pointer"
            >
              <span>⌘K</span>
            </button>
          </div>

          {/* Minimal Hairline Metrics Strip */}
          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-5">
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

        {/* Right Column: Design-First Editorial Photography Showcase Card */}
        <div className="lg:col-span-5">
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-3xl opacity-25 blur-2xl"
              style={{
                background:
                  'radial-gradient(circle at 40% 30%, var(--accent), transparent 65%)',
              }}
            />

            <div className="relative overflow-hidden rounded-3xl border border-white/14 bg-[#0d1018]/90 p-3 shadow-2xl shadow-black/60 backdrop-blur-xl">
              {/* Top Studio Strip */}
              <div className="mb-2.5 flex items-center justify-between px-1.5">
                <div className="flex items-center gap-2">
                  <Camera className="h-3.5 w-3.5 text-accent" />
                  <span className="font-mono text-[11px] text-zinc-300">
                    {PORTFOLIO.profile.instaHandle} · Featured Frame
                  </span>
                </div>
                <a
                  href="#photography"
                  className="font-mono text-[11px] text-accent hover:underline"
                >
                  Gallery →
                </a>
              </div>

              {/* Photo Viewport */}
              <a
                href="#photography"
                className="group relative block aspect-[4/4.2] overflow-hidden rounded-2xl border border-white/10 bg-[#08090e]"
              >
                <img
                  src={activeFrame.image}
                  alt={activeFrame.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

                {/* Top Likes Pill */}
                <div className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur-md">
                  <Heart className="h-3 w-3 fill-current text-accent" />
                  <span>{activeFrame.likes}</span>
                </div>

                {/* Bottom Editorial Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
                    {activeFrame.location} · {activeFrame.date}
                  </p>
                  <p className="font-display mt-1 text-lg font-bold text-white">
                    {activeFrame.title}
                  </p>
                </div>
              </a>

              {/* Frame Switcher Dots */}
              <div className="mt-3 flex items-center justify-between px-1.5 pb-1">
                <div className="flex items-center gap-1.5">
                  {FEATURED_FRAMES.map((frame, idx) => {
                    const active = idx === frameIndex;
                    return (
                      <button
                        key={frame.id}
                        type="button"
                        onClick={() => setFrameIndex(idx)}
                        aria-label={`Preview ${frame.title}`}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                          active ? 'bg-accent w-7' : 'w-2 bg-white/25 hover:bg-white/50'
                        }`}
                      />
                    );
                  })}
                </div>
                <span className="font-mono text-[11px] text-zinc-400">
                  0{frameIndex + 1} / 0{FEATURED_FRAMES.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
