import { useEffect, useRef, useState } from 'react';
import { Moon, Sparkles, X } from 'lucide-react';

type CatMood = 'awake' | 'happy' | 'play' | 'nap';
type RoamPhase = 'idle' | 'going' | 'acting' | 'returning';
type SpotAction = 'pounce' | 'hearts' | 'inspect' | 'spark';

interface PawMark {
  id: number;
  x: number;
  y: number;
  kind: 'paw' | 'spark';
}

const PET_QUIPS = [
  'purr~ ♡',
  'exploring @picsbyishant 📸',
  '9.68 CGPA energy ✨',
  'click anywhere & watch me run!',
  'C++ & Unity mode 🎮',
];

const ACTION_QUIPS: Record<SpotAction, string[]> = {
  pounce: ['tap tap! ✨', 'pounced it! 🐾'],
  hearts: ['purr~ nice spot! ♡', 'love this spot! ♥'],
  inspect: ["ooh, what's here? 👀", 'sniff sniff... neat! 🐾'],
  spark: ['caught the hue! 🎨', 'boop! ✨'],
};

const ACTIONS: SpotAction[] = ['pounce', 'hearts', 'inspect', 'spark'];

function getHomePos() {
  if (typeof window === 'undefined') return { x: 1120, y: 640 };
  return {
    x: Math.max(24, window.innerWidth - 120),
    y: Math.max(96, window.innerHeight - 134),
  };
}

export function InteractiveCat() {
  const catBtnRef = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState(getHomePos);
  const posRef = useRef(pos);
  const targetRef = useRef(pos);
  const phaseRef = useRef<RoamPhase>('idle');

  const [phase, setPhase] = useState<RoamPhase>('idle');
  const [facing, setFacing] = useState<1 | -1>(1);
  const [spotAction, setSpotAction] = useState<SpotAction>('pounce');
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [mood, setMood] = useState<CatMood>('awake');
  const [blinking, setBlinking] = useState(false);
  const [quip, setQuip] = useState<string | null>('click anywhere & I’ll go check it out! 🐾');
  const [hearts, setHearts] = useState<number[]>([]);
  const [pawMarks, setPawMarks] = useState<PawMark[]>([]);
  const [minimized, setMinimized] = useState(false);
  const [laserPos, setLaserPos] = useState({ x: -100, y: -100 });

  const quipIndex = useRef(0);
  const actionIndex = useRef(0);
  const heartId = useRef(1);
  const pawId = useRef(1);
  const happyTimeout = useRef<number | null>(null);
  const quipTimeout = useRef<number | null>(null);
  const actTimeout = useRef<number | null>(null);

  const showQuip = (text: string, duration = 2800) => {
    setQuip(text);
    if (quipTimeout.current) clearTimeout(quipTimeout.current);
    quipTimeout.current = window.setTimeout(() => setQuip(null), duration);
  };

  const spawnHearts = (count = 2) => {
    for (let i = 0; i < count; i++) {
      const id = heartId.current++;
      window.setTimeout(() => {
        setHearts((prev) => [...prev.slice(-5), id]);
        window.setTimeout(() => {
          setHearts((prev) => prev.filter((item) => item !== id));
        }, 1100);
      }, i * 160);
    }
  };

  const spawnPawMark = (x: number, y: number, kind: 'paw' | 'spark') => {
    const id = pawId.current++;
    setPawMarks((prev) => [...prev.slice(-6), { id, x, y, kind }]);
    window.setTimeout(() => {
      setPawMarks((prev) => prev.filter((m) => m.id !== id));
    }, 2400);
  };

  useEffect(() => {
    quipTimeout.current = window.setTimeout(() => setQuip(null), 4600);
    return () => {
      if (quipTimeout.current) clearTimeout(quipTimeout.current);
      if (actTimeout.current) clearTimeout(actTimeout.current);
      if (happyTimeout.current) clearTimeout(happyTimeout.current);
    };
  }, []);

  // Natural blinking
  useEffect(() => {
    const blinkInterval = window.setInterval(() => {
      setBlinking(true);
      window.setTimeout(() => setBlinking(false), 150);
    }, 4200);
    return () => clearInterval(blinkInterval);
  }, []);

  // Keep home anchor updated on viewport resize
  useEffect(() => {
    const onResize = () => {
      if (phaseRef.current === 'idle') {
        const home = getHomePos();
        posRef.current = home;
        targetRef.current = home;
        setPos(home);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Track pointer for eye pupils + laser dot
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (mood === 'play') {
        setLaserPos({ x: e.clientX, y: e.clientY });
      }
      if (!catBtnRef.current || mood === 'nap') return;

      const rect = catBtnRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.48;
      const cy = rect.top + rect.height * 0.45;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(1, Math.hypot(dx, dy) / 260);
      setEyeOffset({
        x: Math.cos(angle) * 3.1 * dist,
        y: Math.sin(angle) * 2.6 * dist,
      });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [mood]);

  // Listen to page clicks: cat runs over, does a fun action, then trots back home!
  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      if (minimized || mood === 'nap') return;
      const el = e.target as HTMLElement | null;
      if (el?.closest('[data-cat-ui="true"]')) return;

      const clickX = e.clientX;
      const clickY = e.clientY;
      const clampedX = Math.min(Math.max(16, clickX - 49), window.innerWidth - 116);
      const clampedY = Math.min(Math.max(84, clickY - 70), window.innerHeight - 120);

      if (actTimeout.current) {
        clearTimeout(actTimeout.current);
        actTimeout.current = null;
      }

      const nextAction = ACTIONS[actionIndex.current % ACTIONS.length];
      actionIndex.current += 1;
      setSpotAction(nextAction);

      targetRef.current = { x: clampedX, y: clampedY };
      phaseRef.current = 'going';
      setPhase('going');
      setFacing(clampedX < posRef.current.x ? -1 : 1);
      showQuip('omw! 🐾', 1400);
    };

    window.addEventListener('click', onDocumentClick);
    return () => window.removeEventListener('click', onDocumentClick);
  }, [minimized, mood]);

  // Smooth rAF travel loop for going -> acting -> returning -> idle
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const currentPhase = phaseRef.current;
      if (currentPhase === 'going' || currentPhase === 'returning') {
        const dest = currentPhase === 'returning' ? getHomePos() : targetRef.current;
        const dx = dest.x - posRef.current.x;
        const dy = dest.y - posRef.current.y;
        const dist = Math.hypot(dx, dy);
        const speed = 560; // px per second

        if (dist <= 6) {
          posRef.current = dest;
          setPos(dest);

          if (currentPhase === 'going') {
            phaseRef.current = 'acting';
            setPhase('acting');

            // Perform action at destination!
            const act = ACTIONS[(actionIndex.current - 1 + ACTIONS.length) % ACTIONS.length];
            const options = ACTION_QUIPS[act];
            showQuip(options[Math.floor(Math.random() * options.length)], 1600);

            if (act === 'hearts') {
              spawnHearts(3);
            } else if (act === 'inspect') {
              spawnPawMark(dest.x + 48, dest.y + 84, 'paw');
            } else {
              spawnPawMark(dest.x + 48, dest.y + 72, 'spark');
              spawnHearts(1);
            }

            actTimeout.current = window.setTimeout(() => {
              const home = getHomePos();
              targetRef.current = home;
              phaseRef.current = 'returning';
              setPhase('returning');
              setFacing(home.x < posRef.current.x ? -1 : 1);
            }, 1250);
          } else {
            phaseRef.current = 'idle';
            setPhase('idle');
            setFacing(1);
            showQuip('back home~ 🐾', 1300);
          }
        } else {
          const stepDist = Math.min(dist, speed * dt);
          const next = {
            x: posRef.current.x + (dx / dist) * stepDist,
            y: posRef.current.y + (dy / dist) * stepDist,
          };
          posRef.current = next;
          setPos(next);
          setFacing(dx < -1 ? -1 : 1);
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePet = () => {
    if (mood === 'nap') {
      setMood('awake');
      showQuip('*stretches* wide awake! 🐾');
      return;
    }

    setMood('happy');
    if (happyTimeout.current) clearTimeout(happyTimeout.current);
    happyTimeout.current = window.setTimeout(() => {
      setMood((prev) => (prev === 'happy' ? 'awake' : prev));
    }, 1400);

    const nextQuip = PET_QUIPS[quipIndex.current % PET_QUIPS.length];
    quipIndex.current += 1;
    showQuip(nextQuip);
    spawnHearts(2);
  };

  const togglePlay = () => {
    if (mood === 'play') {
      setMood('awake');
      showQuip('laser paused');
    } else {
      setMood('play');
      showQuip('laser chase ON! 🔴');
    }
  };

  const toggleNap = () => {
    if (mood === 'nap') {
      setMood('awake');
      showQuip('good morning! ☀️');
    } else {
      if (actTimeout.current) clearTimeout(actTimeout.current);
      const home = getHomePos();
      posRef.current = home;
      targetRef.current = home;
      phaseRef.current = 'idle';
      setPhase('idle');
      setPos(home);
      setFacing(1);
      setMood('nap');
      setEyeOffset({ x: 0, y: 0 });
      showQuip('zZz...');
    }
  };

  if (minimized) {
    return (
      <button
        type="button"
        data-cat-ui="true"
        onClick={() => setMinimized(false)}
        aria-label="Wake companion cat"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#161324]/95 px-3.5 py-2 font-mono text-xs text-white shadow-xl backdrop-blur-md transition-transform hover:scale-105 cursor-pointer"
      >
        <span>🐾</span>
        <span>Cat</span>
      </button>
    );
  }

  const isTraveling = phase === 'going' || phase === 'returning';
  const isActing = phase === 'acting';
  const showHappyEyes = mood === 'happy' || (isActing && (spotAction === 'hearts' || spotAction === 'spark'));
  const headTilt =
    mood === 'play'
      ? `translate(${(eyeOffset.x * 0.7).toFixed(1)}px, ${(eyeOffset.y * 0.5).toFixed(1)}px)`
      : isActing && spotAction === 'inspect'
      ? 'rotate(-8deg)'
      : 'translate(0px, 0px)';

  return (
    <>
      {/* Optional Play-Mode Laser Dot */}
      {mood === 'play' && laserPos.x > 0 && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-40 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500 shadow-[0_0_16px_4px_rgba(244,63,94,0.85)]"
          style={{ left: laserPos.x, top: laserPos.y }}
        />
      )}

      {/* Temporary Pawprints & Sparkles left at clicked spots */}
      {pawMarks.map((mark) => (
        <div
          key={mark.id}
          aria-hidden="true"
          className="animate-float-up pointer-events-none fixed z-30 -translate-x-1/2 -translate-y-1/2 text-base"
          style={{ left: mark.x, top: mark.y }}
        >
          {mark.kind === 'paw' ? '🐾' : '✨'}
        </div>
      ))}

      {/* Moving Cat Sprite */}
      <div
        data-cat-ui="true"
        className={`fixed left-0 top-0 z-40 flex flex-col items-center ${
          isTraveling ? 'pointer-events-none' : ''
        }`}
        style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }}
      >
        {/* Speech Bubble */}
        {quip && (
          <div className="mb-1 whitespace-nowrap rounded-2xl border border-white/15 bg-[#161324]/95 px-3 py-1 font-mono text-[11px] font-medium text-white shadow-xl backdrop-blur-md">
            {quip}
          </div>
        )}

        <div className="group relative flex flex-col items-center">
          {/* Floating Hearts */}
          <div className="pointer-events-none absolute -top-4 inset-x-0 flex justify-center">
            {hearts.map((id) => (
              <span key={id} className="animate-float-up text-accent absolute text-sm font-bold">
                ♥
              </span>
            ))}
          </div>

          {/* Minimize button when idle */}
          {phase === 'idle' && (
            <button
              type="button"
              onClick={() => setMinimized(true)}
              aria-label="Minimize companion cat"
              className="absolute -right-1 -top-1 z-20 flex h-5 w-5 items-center justify-center rounded-full border border-white/20 bg-[#161324] text-zinc-300 opacity-0 transition-opacity group-hover:opacity-100 hover:text-white cursor-pointer"
            >
              <X className="h-3 w-3" />
            </button>
          )}

          {/* Clickable SVG Cat */}
          <button
            ref={catBtnRef}
            type="button"
            onClick={handlePet}
            aria-label="Pet interactive companion cat"
            title="Click to pet me, or click anywhere on the page!"
            className={`relative cursor-pointer select-none focus:outline-none ${
              isTraveling
                ? 'animate-cat-trot'
                : isActing && (spotAction === 'pounce' || spotAction === 'spark')
                ? 'animate-cat-hop'
                : 'transition-transform duration-200 hover:scale-105 active:scale-95'
            }`}
          >
            <svg
              width="98"
              height="92"
              viewBox="0 0 112 106"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{
                transform: `scaleX(${facing})`,
                transition: 'transform 160ms ease-out',
              }}
              className="drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)]"
            >
              {/* Wagging Tail */}
              <path
                d="M76 78 C 94 74, 102 58, 94 45 C 90 39, 84 44, 88 51 C 92 59, 86 68, 74 71"
                stroke="#ffffff"
                strokeOpacity="0.85"
                strokeWidth="9"
                strokeLinecap="round"
                className={
                  isTraveling || mood === 'play' || mood === 'happy'
                    ? 'animate-cat-tail-fast'
                    : 'animate-cat-tail'
                }
              />
              <path
                d="M76 78 C 94 74, 102 58, 94 45 C 90 39, 84 44, 88 51 C 92 59, 86 68, 74 71"
                stroke="#1c192b"
                strokeWidth="6.5"
                strokeLinecap="round"
                className={
                  isTraveling || mood === 'play' || mood === 'happy'
                    ? 'animate-cat-tail-fast'
                    : 'animate-cat-tail'
                }
              />

              {/* Body */}
              <ellipse cx="52" cy="74" rx="26" ry="20" fill="#1c192b" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="2" />
              <ellipse cx="50" cy="78" rx="12" ry="13" fill="#f6f3ec" />

              {/* Paws */}
              <ellipse cx="40" cy="91" rx="7" ry="4.5" fill="#f6f3ec" stroke="#1c192b" strokeWidth="1.5" />
              <ellipse cx="62" cy="91" rx="7" ry="4.5" fill="#f6f3ec" stroke="#1c192b" strokeWidth="1.5" />

              {/* Accent Collar + Bell */}
              <path d="M35 61 Q 50 67, 65 61" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
              <circle cx="50" cy="66" r="3.5" fill="#fbbf24" stroke="#1c192b" strokeWidth="1.2" />

              {/* Head Group */}
              <g style={{ transform: headTilt, transformOrigin: '50px 44px', transition: 'transform 140ms ease-out' }}>
                <path d="M27 40 L23 15 L43 28 Z" fill="#1c192b" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="2" strokeLinejoin="round" />
                <path d="M73 40 L77 15 L57 28 Z" fill="#1c192b" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="2" strokeLinejoin="round" />
                <path d="M29 35 L27 21 L39 29 Z" fill="#fb7185" fillOpacity="0.75" />
                <path d="M71 35 L73 21 L61 29 Z" fill="#fb7185" fillOpacity="0.75" />

                <ellipse cx="50" cy="43" rx="25" ry="21" fill="#1c192b" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="2" />

                {/* Eyes */}
                {mood === 'nap' ? (
                  <>
                    <path d="M35 43 Q 39 46, 43 43" stroke="#f6f3ec" strokeWidth="2.2" strokeLinecap="round" />
                    <path d="M57 43 Q 61 46, 65 43" stroke="#f6f3ec" strokeWidth="2.2" strokeLinecap="round" />
                  </>
                ) : showHappyEyes ? (
                  <>
                    <path d="M35 44 Q 39 38, 43 44" stroke="#f6f3ec" strokeWidth="2.4" strokeLinecap="round" />
                    <path d="M57 44 Q 61 38, 65 44" stroke="#f6f3ec" strokeWidth="2.4" strokeLinecap="round" />
                  </>
                ) : blinking ? (
                  <>
                    <line x1="35" y1="43" x2="43" y2="43" stroke="#f6f3ec" strokeWidth="2.2" strokeLinecap="round" />
                    <line x1="57" y1="43" x2="65" y2="43" stroke="#f6f3ec" strokeWidth="2.2" strokeLinecap="round" />
                  </>
                ) : (
                  <>
                    <circle cx="39" cy="43" r="6" fill="#fef3c7" />
                    <circle cx="61" cy="43" r="6" fill="#fef3c7" />
                    <circle
                      cx={39 + eyeOffset.x * facing}
                      cy={43 + eyeOffset.y}
                      r={mood === 'play' || isTraveling ? 3.8 : 3.1}
                      fill="#09090b"
                    />
                    <circle
                      cx={61 + eyeOffset.x * facing}
                      cy={43 + eyeOffset.y}
                      r={mood === 'play' || isTraveling ? 3.8 : 3.1}
                      fill="#09090b"
                    />
                    <circle cx={38 + eyeOffset.x * facing * 0.6} cy={41.5 + eyeOffset.y * 0.6} r="1.2" fill="#ffffff" />
                    <circle cx={60 + eyeOffset.x * facing * 0.6} cy={41.5 + eyeOffset.y * 0.6} r="1.2" fill="#ffffff" />
                  </>
                )}

                <ellipse cx="32" cy="49" rx="3.2" ry="1.8" fill="#fb7185" fillOpacity="0.55" />
                <ellipse cx="68" cy="49" rx="3.2" ry="1.8" fill="#fb7185" fillOpacity="0.55" />
                <polygon points="48,48 52,48 50,51" fill="#fb7185" />
                <path d="M46 53 Q 48 55, 50 52 Q 52 55, 54 53" stroke="#f6f3ec" strokeWidth="1.6" strokeLinecap="round" fill="none" />
                <path d="M22 45 L31 46 M21 50 L31 49" stroke="#d4d4d8" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M78 45 L69 46 M79 50 L69 49" stroke="#d4d4d8" strokeWidth="1.2" strokeLinecap="round" />
              </g>
            </svg>
          </button>
        </div>
      </div>

      {/* Home Corner Mode Dock (always anchored neatly at bottom-right) */}
      <div
        data-cat-ui="true"
        className="fixed bottom-4 right-5 z-40 flex items-center gap-1 rounded-full border border-white/15 bg-[#161324]/95 p-1 text-[10px] shadow-lg backdrop-blur-md"
      >
        <button
          type="button"
          onClick={togglePlay}
          aria-pressed={mood === 'play'}
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono transition-colors cursor-pointer ${
            mood === 'play'
              ? 'bg-accent font-bold'
              : 'text-zinc-300 hover:bg-white/10 hover:text-white'
          }`}
        >
          <Sparkles className="h-2.5 w-2.5" />
          <span>Laser</span>
        </button>
        <button
          type="button"
          onClick={toggleNap}
          aria-pressed={mood === 'nap'}
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono transition-colors cursor-pointer ${
            mood === 'nap'
              ? 'bg-white/20 font-bold text-white'
              : 'text-zinc-300 hover:bg-white/10 hover:text-white'
          }`}
        >
          <Moon className="h-2.5 w-2.5" />
          <span>Nap</span>
        </button>
      </div>
    </>
  );
}
