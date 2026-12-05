import { PORTFOLIO } from '../data/portfolio';

function MarqueeRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const repeated = [...items, ...items];
  return (
    <div className="overflow-hidden py-1.5">
      <div className={reverse ? 'animate-marquee-reverse' : 'animate-marquee'}>
        {repeated.map((tech, idx) => (
          <div
            key={`${tech}-${idx}`}
            className="mx-2 flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 font-mono text-xs text-zinc-200 backdrop-blur-sm transition-colors hover:border-accent hover:text-white"
          >
            <span className="bg-accent h-1.5 w-1.5 rounded-full opacity-90" />
            <span>{tech}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TechMarquee() {
  return (
    <section
      aria-label="Technologies and tools"
      className="marquee-container relative border-y border-white/10 bg-white/[0.02] py-6 backdrop-blur-sm"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#110f1a] to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#110f1a] to-transparent sm:w-28" />

      <MarqueeRow items={PORTFOLIO.techStack.rowOne} />
      <MarqueeRow items={PORTFOLIO.techStack.rowTwo} reverse />
    </section>
  );
}
