import { useState, useEffect, useMemo } from 'react';
import { ArrowRight, Copy, FolderGit2, Palette, Search, X } from 'lucide-react';
import { PORTFOLIO, type AccentTheme, type ProjectItem } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onAccentChange: (theme: AccentTheme) => void;
  onSelectProject: (project: ProjectItem) => void;
  hueEnabled: boolean;
  onToggleHue: () => void;
}

interface PaletteAction {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: 'nav' | 'project' | 'theme' | 'copy';
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onAccentChange,
  onSelectProject,
  hueEnabled,
  onToggleHue,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const actions = useMemo<PaletteAction[]>(() => {
    const jump = (id: string) => {
      onClose();
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    const navActions: PaletteAction[] = [
      { id: 'nav-top', group: 'Navigate', label: 'Back to Top', hint: '#top', icon: 'nav', run: () => jump('top') },
      { id: 'nav-projects', group: 'Navigate', label: 'Selected Projects', hint: '#projects', icon: 'nav', run: () => jump('projects') },
      { id: 'nav-photo', group: 'Navigate', label: 'Photography (@picsbyishant)', hint: '#photography', icon: 'nav', run: () => jump('photography') },
      { id: 'nav-craft', group: 'Navigate', label: 'Skills & Foundations', hint: '#capabilities', icon: 'nav', run: () => jump('capabilities') },
      { id: 'nav-edu', group: 'Navigate', label: 'Education & Leadership', hint: '#education', icon: 'nav', run: () => jump('education') },
      { id: 'nav-contact', group: 'Navigate', label: 'Contact & Socials', hint: '#contact', icon: 'nav', run: () => jump('contact') },
    ];

    const projectActions: PaletteAction[] = PORTFOLIO.projects.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: `Inspect ${p.title}`,
      hint: p.category,
      icon: 'project',
      run: () => {
        onClose();
        onSelectProject(p);
      },
    }));

    const themeActions: PaletteAction[] = (
      [
        ['terracotta', 'Terracotta'],
        ['cobalt', 'Cobalt Blue'],
        ['emerald', 'Botanical Green'],
        ['amber', 'Desert Gold'],
      ] as [AccentTheme, string][]
    ).map(([themeId, label]) => ({
      id: `theme-${themeId}`,
      group: 'Theme',
      label: `Switch Accent: ${label}`,
      hint: themeId,
      icon: 'theme',
      run: () => {
        onAccentChange(themeId);
        onClose();
      },
    }));

    const utilActions: PaletteAction[] = [
      {
        id: 'toggle-hue',
        group: 'Utilities',
        label: hueEnabled ? 'Disable Cursor Hue Aura' : 'Enable Cursor Hue Aura',
        hint: hueEnabled ? 'Active' : 'Off',
        icon: 'theme',
        run: () => {
          onToggleHue();
          onClose();
        },
      },
      {
        id: 'copy-email',
        group: 'Utilities',
        label: `Copy Email (${PORTFOLIO.profile.email})`,
        hint: 'Clipboard',
        icon: 'copy',
        run: () => {
          navigator.clipboard.writeText(PORTFOLIO.profile.email);
          onClose();
        },
      },
    ];

    return [...navActions, ...projectActions, ...themeActions, ...utilActions];
  }, [hueEnabled, onAccentChange, onClose, onSelectProject, onToggleHue]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-24 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#0c0f17] shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search className="h-4 w-4 text-accent" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, inspect project, or switch theme..."
            className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-8 text-center font-mono text-xs text-zinc-500">
              No matching commands for &ldquo;{query}&rdquo;
            </p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.run}
                className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-white/[0.07] cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  {item.icon === 'project' && <FolderGit2 className="h-4 w-4 text-accent" />}
                  {item.icon === 'theme' && <Palette className="h-4 w-4 text-accent" />}
                  {item.icon === 'copy' && <Copy className="h-4 w-4 text-accent" />}
                  {item.icon === 'nav' && <ArrowRight className="h-4 w-4 text-zinc-400" />}
                  <span className="text-sm font-medium text-zinc-100">{item.label}</span>
                </div>
                <span className="font-mono text-[11px] text-zinc-500">{item.hint}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
