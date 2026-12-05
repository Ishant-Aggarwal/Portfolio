import { useState, useEffect } from 'react';
import { Command, Menu, X, Palette } from 'lucide-react';
import { PORTFOLIO, type AccentTheme } from '../data/portfolio';

interface NavbarProps {
  accent: AccentTheme;
  onAccentChange: (theme: AccentTheme) => void;
  onOpenPalette: () => void;
}

const ACCENT_OPTIONS: { id: AccentTheme; label: string; color: string }[] = [
  { id: 'terracotta', label: 'Terracotta', color: '#d9532f' },
  { id: 'cobalt', label: 'Cobalt Blue', color: '#2563eb' },
  { id: 'emerald', label: 'Botanical Green', color: '#059669' },
  { id: 'amber', label: 'Desert Gold', color: '#d97706' },
];

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Photography', href: '#photography' },
  { label: 'Skills', href: '#capabilities' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ accent, onAccentChange, onOpenPalette }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-white transition-all duration-300 ${
          scrolled
            ? 'border-white/15 bg-[#0e1017]/95 shadow-2xl shadow-black/30 backdrop-blur-xl'
            : 'border-black/15 bg-[#11131b]/95 shadow-lg shadow-black/15 backdrop-blur-md'
        }`}
      >
        {/* Brand Monogram */}
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-3 focus:outline-none"
          aria-label="Scroll to top"
        >
          <span className="bg-accent flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold tracking-tight transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
            {PORTFOLIO.profile.initials}
          </span>
          <div className="hidden whitespace-nowrap sm:block">
            <p className="font-display text-sm font-bold tracking-tight text-white">
              {PORTFOLIO.profile.name}
            </p>
            <p className="font-mono text-[11px] text-zinc-400">{PORTFOLIO.profile.instaHandle}</p>
          </div>
        </a>

        {/* Desktop Links (lg+ prevents crowding around ~850px tablets) */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Controls: Theme Switcher + Command Palette */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Interactive Studio Palette Dots */}
          <div
            className="hidden items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-2.5 py-1.5 sm:flex"
            role="group"
            aria-label="Accent color switcher"
          >
            <Palette className="mr-1 h-3.5 w-3.5 text-zinc-400" />
            {ACCENT_OPTIONS.map((opt) => {
              const active = accent === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onAccentChange(opt.id)}
                  title={`Theme: ${opt.label}`}
                  aria-label={`Switch theme to ${opt.label}`}
                  aria-pressed={active}
                  className={`h-4 w-4 rounded-full transition-all duration-200 cursor-pointer ${
                    active
                      ? 'scale-115 ring-2 ring-white ring-offset-2 ring-offset-[#11131b]'
                      : 'opacity-70 hover:opacity-100 hover:scale-110'
                  }`}
                  style={{ backgroundColor: opt.color }}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenPalette}
            className="flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-white/10 px-3 py-2 font-mono text-xs text-zinc-100 transition-all hover:border-white/30 hover:bg-white/15 cursor-pointer"
          >
            <Command className="h-3.5 w-3.5 text-accent" />
            <span className="hidden sm:inline">Command</span>
            <kbd className="hidden rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-zinc-300 xl:inline">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-zinc-100 lg:hidden cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/15 bg-[#0e1017]/95 p-4 text-white shadow-2xl backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-zinc-200 hover:bg-white/10"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 sm:hidden">
            <span className="font-mono text-xs text-zinc-400">Studio Accent</span>
            <div className="flex items-center gap-2">
              {ACCENT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onAccentChange(opt.id)}
                  aria-label={`Switch theme to ${opt.label}`}
                  className={`h-5 w-5 rounded-full ${
                    accent === opt.id ? 'ring-2 ring-white ring-offset-2 ring-offset-[#0e1017]' : 'opacity-70'
                  }`}
                  style={{ backgroundColor: opt.color }}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
