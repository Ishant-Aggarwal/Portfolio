import { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, CornerDownLeft } from 'lucide-react';
import { PORTFOLIO, type AccentTheme } from '../data/portfolio';

interface TerminalLine {
  id: number;
  type: 'input' | 'output' | 'accent' | 'error';
  text: string;
}

interface InteractiveTerminalProps {
  onAccentChange: (theme: AccentTheme) => void;
  onJumpTo: (sectionId: string) => void;
}

const INITIAL_LINES: TerminalLine[] = [
  { id: 1, type: 'accent', text: `~ ${PORTFOLIO.profile.handle} — interactive shell` },
  { id: 2, type: 'output', text: 'Type "help" or click a command chip below to explore.' },
  { id: 3, type: 'input', text: 'whoami' },
  {
    id: 4,
    type: 'output',
    text: `${PORTFOLIO.profile.name} — B.Tech AI & DS @ USAR, GGSIPU (CGPA 9.68/10)`,
  },
];

const QUICK_COMMANDS = ['help', 'skills', 'projects', 'theme cyan', 'contact'];

export function InteractiveTerminal({ onAccentChange, onJumpTo }: InteractiveTerminalProps) {
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(10);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const appendLines = (entries: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev.slice(-18),
      ...entries.map((entry) => ({ ...entry, id: nextId.current++ })),
    ]);
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;

    const lower = cmd.toLowerCase();
    const parts = lower.split(/\s+/);
    const base = parts[0];

    if (base === 'clear') {
      setLines([
        { id: nextId.current++, type: 'accent', text: 'Terminal cleared. Type "help" for commands.' },
      ]);
      setInput('');
      return;
    }

    const output: Omit<TerminalLine, 'id'>[] = [{ type: 'input', text: cmd }];

    switch (base) {
      case 'help':
        output.push(
          { type: 'accent', text: 'Available commands:' },
          { type: 'output', text: '  whoami            → education, CGPA & status' },
          { type: 'output', text: '  skills            → languages, tools & core CS' },
          { type: 'output', text: '  projects          → jump to selected projects' },
          { type: 'output', text: '  education         → jump to academics & activities' },
          { type: 'output', text: '  theme <color>     → lime | cyan | violet | ember' },
          { type: 'output', text: '  contact           → jump to contact section' },
          { type: 'output', text: '  clear             → reset terminal' }
        );
        break;
      case 'whoami':
        output.push(
          { type: 'accent', text: `${PORTFOLIO.profile.name} (${PORTFOLIO.profile.location})` },
          { type: 'output', text: 'B.Tech AI & Data Science · USAR, GGSIPU · CGPA 9.68/10' },
          { type: 'output', text: `Status: ${PORTFOLIO.profile.availability}` }
        );
        break;
      case 'skills':
        output.push(
          { type: 'accent', text: 'Technical Skills & Coursework:' },
          { type: 'output', text: 'Languages: C, C++, Python (Basic), SQL (Basic)' },
          { type: 'output', text: 'Tools: Unity, Git (Basic), Excel, PowerPoint, Word, Canva' },
          { type: 'output', text: 'Core: DSA, OOP, DBMS, Basic ML, Problem Solving' }
        );
        break;
      case 'projects':
        output.push({
          type: 'accent',
          text: `Loaded ${PORTFOLIO.projects.length} projects → scrolling to #projects`,
        });
        onJumpTo('projects');
        break;
      case 'education':
        output.push({
          type: 'accent',
          text: 'B.Tech AI & DS (CGPA 9.68/10) → scrolling to #education',
        });
        onJumpTo('education');
        break;
      case 'contact':
        output.push(
          { type: 'accent', text: `Email: ${PORTFOLIO.profile.email} · ${PORTFOLIO.profile.phone}` },
          { type: 'output', text: 'Scrolling to #contact...' }
        );
        onJumpTo('contact');
        break;
      case 'theme': {
        const target = parts[1] as AccentTheme | undefined;
        if (target && ['lime', 'cyan', 'violet', 'ember'].includes(target)) {
          onAccentChange(target);
          output.push({ type: 'accent', text: `Accent theme switched to "${target}".` });
        } else {
          output.push({
            type: 'error',
            text: 'Usage: theme <lime|cyan|violet|ember>',
          });
        }
        break;
      }
      default:
        output.push({
          type: 'error',
          text: `Command not found: "${cmd}". Try "help".`,
        });
    }

    appendLines(output);
    setInput('');
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#0b0d14]/95 shadow-2xl shadow-black/60 backdrop-blur-xl">
      {/* Window Chrome */}
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-rose-500/80" />
          <span className="h-3 w-3 rounded-full bg-amber-400/80" />
          <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
        </div>
        <div className="flex items-center gap-1.5 font-mono text-xs text-zinc-400">
          <TerminalIcon className="h-3.5 w-3.5 text-accent" />
          <span>dev-shell — zsh</span>
        </div>
        <span className="rounded bg-white/6 px-2 py-0.5 font-mono text-[10px] text-zinc-400">
          interactive
        </span>
      </div>

      {/* Terminal Output */}
      <div
        ref={scrollRef}
        className="h-60 space-y-2 overflow-y-auto px-4 py-4 font-mono text-xs leading-relaxed sm:h-64"
      >
        {lines.map((line) => {
          if (line.type === 'input') {
            return (
              <div key={line.id} className="flex items-center gap-2 text-zinc-100">
                <span className="text-accent font-bold">❯</span>
                <span>{line.text}</span>
              </div>
            );
          }
          if (line.type === 'accent') {
            return (
              <p key={line.id} className="text-accent">
                {line.text}
              </p>
            );
          }
          if (line.type === 'error') {
            return (
              <p key={line.id} className="text-rose-400">
                {line.text}
              </p>
            );
          }
          return (
            <p key={line.id} className="whitespace-pre-wrap text-zinc-300">
              {line.text}
            </p>
          );
        })}
      </div>

      {/* Quick Chips */}
      <div className="flex flex-wrap gap-1.5 border-t border-white/8 bg-white/[0.02] px-4 py-2.5">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition-colors hover:border-accent hover:text-white cursor-pointer"
          >
            $ {cmd}
          </button>
        ))}
      </div>

      {/* Input Prompt */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(input);
        }}
        className="flex items-center gap-2 border-t border-white/10 bg-[#08090f] px-4 py-3"
      >
        <span className="font-mono text-xs font-bold text-accent">❯</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='Type "help" or "theme violet"...'
          aria-label="Interactive portfolio terminal input"
          className="w-full bg-transparent font-mono text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Run terminal command"
          className="flex items-center gap-1 rounded-md bg-white/8 px-2 py-1 font-mono text-[10px] text-zinc-300 transition-colors hover:bg-white/15 cursor-pointer"
        >
          <span>Run</span>
          <CornerDownLeft className="h-3 w-3" />
        </button>
      </form>
    </div>
  );
}
