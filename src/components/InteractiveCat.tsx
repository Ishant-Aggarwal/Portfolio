import { useCallback, useEffect, useRef, useState } from 'react';
import { Moon, Sparkles, X } from 'lucide-react';

type CatMood = 'awake' | 'happy' | 'play' | 'nap';
type RoamPhase = 'idle' | 'going' | 'acting' | 'returning';
type SpotAction = 'pounce' | 'hearts' | 'inspect' | 'spark' | 'moon';

interface TrailEffect {
  id: number;
  x: number;
  y: number;
  kind: 'paw' | 'spark' | 'dust' | 'moon';
}

const PET_QUIPS = [
  'purr~ ♡',
  'exploring @picsbyishant 📸',
  'stage anchor mode 🎤',
  'click anywhere to see me trot!',
  '9.68 CGPA energy ✨',
];

const ACTION_QUIPS: Record<SpotAction, string[]> = {
  pounce: ['tap tap! ✨', 'pounced it! 🐾'],
  hearts: ['purr~ nice spot! ♡', 'love this spot! ♥'],
  inspect: ["ooh, what's here? 👀", 'sniff sniff... neat! 🐾'],
  spark: ['boop! ✨', 'caught the hue! 🎨'],
  moon: ['moonbeams unlocked! 🌙✨'],
};

const NORMAL_ACTIONS: Exclude<SpotAction, 'moon'>[] = ['pounce', 'hearts', 'inspect', 'spark'];
const CAT_WIDTH = 102;
const CAT_HEIGHT = 98;

export function InteractiveCat() {
  const catBtnRef = useRef<HTMLButtonElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);

  const getHomePos = useCallback(() => {
    if (typeof window === 'undefined') return { x: 1120, y: 636 };
    if (dockRef.current) {
      const rect = dockRef.current.getBoundingClientRect();
      return {
        x: Math.round(rect.left + rect.width / 2 - CAT_WIDTH / 2),
        y: Math.round(rect.top - CAT_HEIGHT - 2),
      };
    }
    return {
      x: Math.max(24, window.innerWidth - 130),
      y: Math.max(96, window.innerHeight - 144),
    };
  }, []);

  const [pos, setPos] = useState(() => getHomePos());
  const posRef = useRef(pos);
  const targetRef = useRef(pos);
  const phaseRef = useRef<RoamPhase>('idle');
  const currentActionRef = useRef<SpotAction>('pounce');
  const lastDustTime = useRef(0);

  const [phase, setPhase] = useState<RoamPhase>('idle');
  const [facing, setFacing] = useState<1 | -1>(1);
  const [spotAction, setSpotAction] = useState<SpotAction>('pounce');
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [mood, setMood] = useState<CatMood>('awake');
  const [blinking, setBlinking] = useState(false);
  const [quip, setQuip] = useState<string | null>('click anywhere! 🐾');
  const [hearts, setHearts] = useState<number[]>([]);
  const [trails, setTrails] = useState<TrailEffect[]>([]);
  const [minimized, setMinimized] = useState(false);
  const [laserPos, setLaserPos] = useState({ x: -100, y: -100 });

  const quipIndex = useRef(0);
  const actionIndex = useRef(0);
  const heartId = useRef(1);
  const trailId = useRef(1);
  const happyTimeout = useRef<number | null>(null);
  const quipTimeout = useRef<number | null>(null);
  const actTimeout = useRef<number | null>(null);

  const showQuip = (text: string, duration = 2600) => {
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

  const spawnTrail = (
    x: number,
    y: number,
    kind: 'paw' | 'spark' | 'dust' | 'moon',
    ttl = 1800
  ) => {
    const id = trailId.current++;
    setTrails((prev) => [...prev.slice(-14), { id, x, y, kind }]);
    window.setTimeout(() => {
      setTrails((prev) => prev.filter((m) => m.id !== id));
    }, ttl);
  };

  // Sync exact dock-aligned home position on mount and resize
  useEffect(() => {
    const syncHome = () => {
      if (phaseRef.current === 'idle') {
        const home = getHomePos();
        posRef.current = home;
        targetRef.current = home;
        setPos(home);
      }
    };
    syncHome();
    window.addEventListener('resize', syncHome);
    return () => window.removeEventListener('resize', syncHome);
  }, [getHomePos, minimized]);

  useEffect(() => {
    quipTimeout.current = window.setTimeout(() => setQuip(null), 4000);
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
      window.setTimeout(() => setBlinking(false), 140);
    }, 4000);
    return () => clearInterval(blinkInterval);
  }, []);

  // Track pointer for eye movement + laser dot
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (mood === 'play') {
        setLaserPos({ x: e.clientX, y: e.clientY });
      }
      if (!catBtnRef.current || mood === 'nap') return;

      const rect = catBtnRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.48;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(1, Math.hypot(dx, dy) / 260);
      setEyeOffset({
        x: Math.cos(angle) * 2.4 * dist,
        y: Math.sin(angle) * 2.0 * dist,
      });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [mood]);

  // Listen to page clicks: cat runs over (or leaps to the Moon if clicked!) and returns home
  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      if (minimized || mood === 'nap') return;
      const el = e.target as HTMLElement | null;
      if (el?.closest('[data-cat-ui="true"]')) return;

      const moonEl = el?.closest('[data-moon-target="true"]') ?? document.getElementById('hero-moon');
      let hitMoon = Boolean(el?.closest('[data-moon-target="true"]'));
      let destX = Math.min(
        Math.max(16, e.clientX - CAT_WIDTH / 2),
        window.innerWidth - CAT_WIDTH - 16
      );
      let destY = Math.min(
        Math.max(84, e.clientY - CAT_HEIGHT * 0.72),
        window.innerHeight - CAT_HEIGHT - 24
      );

      if (moonEl) {
        const mr = moonEl.getBoundingClientRect();
        const mcx = mr.left + mr.width / 2;
        const mcy = mr.top + mr.height / 2;
        if (Math.hypot(e.clientX - mcx, e.clientY - mcy) <= mr.width * 0.44) {
          hitMoon = true;
        }
        if (hitMoon) {
          destX = Math.round(mcx - CAT_WIDTH / 2);
          destY = Math.round(mcy - CAT_HEIGHT * 0.56);
        }
      }

      if (actTimeout.current) {
        clearTimeout(actTimeout.current);
        actTimeout.current = null;
      }

      const nextAction: SpotAction = hitMoon
        ? 'moon'
        : NORMAL_ACTIONS[actionIndex.current++ % NORMAL_ACTIONS.length];

      currentActionRef.current = nextAction;
      setSpotAction(nextAction);

      targetRef.current = { x: destX, y: destY };
      phaseRef.current = 'going';
      setPhase('going');
      setFacing(destX < posRef.current.x ? -1 : 1);
      showQuip(hitMoon ? 'to the moon! 🌙' : 'omw! 🐾', 1600);
    };

    window.addEventListener('click', onDocumentClick);
    return () => window.removeEventListener('click', onDocumentClick);
  }, [minimized, mood]);

  // Smooth rAF travel loop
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
        const speed = currentActionRef.current === 'moon' ? 620 : 540;

        if (now - lastDustTime.current > 130 && dist > 30) {
          lastDustTime.current = now;
          spawnTrail(
            posRef.current.x + 50,
            posRef.current.y + 84,
            currentActionRef.current === 'moon' ? 'spark' : 'dust',
            600
          );
        }

        if (dist <= 6) {
          posRef.current = dest;
          setPos(dest);

          if (currentPhase === 'going') {
            phaseRef.current = 'acting';
            setPhase('acting');

            const act = currentActionRef.current;
            const options = ACTION_QUIPS[act];
            showQuip(options[Math.floor(Math.random() * options.length)], act === 'moon' ? 2400 : 1500);

            if (act === 'moon') {
              window.dispatchEvent(new CustomEvent('lunar-cat-magic'));
              spawnHearts(3);
              for (let i = 0; i < 6; i++) {
                window.setTimeout(() => {
                  const angle = (Math.PI * 2 * i) / 6;
                  spawnTrail(
                    dest.x + 51 + Math.cos(angle) * 52,
                    dest.y + 46 + Math.sin(angle) * 44,
                    i % 2 === 0 ? 'moon' : 'spark',
                    1500
                  );
                }, i * 140);
              }
            } else if (act === 'hearts') {
              spawnHearts(3);
            } else if (act === 'inspect') {
              spawnTrail(dest.x + 52, dest.y + 88, 'paw', 2000);
            } else {
              spawnTrail(dest.x + 52, dest.y + 72, 'spark', 1400);
              spawnHearts(1);
            }

            actTimeout.current = window.setTimeout(() => {
              const home = getHomePos();
              targetRef.current = home;
              phaseRef.current = 'returning';
              setPhase('returning');
              setFacing(home.x < posRef.current.x ? -1 : 1);
            }, act === 'moon' ? 2200 : 1300);
          } else {
            // Arrived cleanly at exact dock-aligned home coordinates
            const wasMoon = currentActionRef.current === 'moon';
            phaseRef.current = 'idle';
            setPhase('idle');
            setFacing(1);
            showQuip(wasMoon ? 'moon-kissed~ 💫' : 'back home~ 🐾', 1500);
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
  }, [getHomePos]);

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
  const isMoonFloating = isActing && spotAction === 'moon';
  const showHappyEyes =
    mood === 'happy' || (isActing && (spotAction === 'hearts' || spotAction === 'spark'));
  const headTilt =
    mood === 'play'
      ? `translate(${(eyeOffset.x * 0.7).toFixed(1)}px, ${(eyeOffset.y * 0.5).toFixed(1)}px)`
      : isActing && spotAction === 'inspect'
      ? 'rotate(-7deg)'
      : 'translate(0px, 0px)';

  const bodyAnimClass = isTraveling
    ? 'animate-cat-trot'
    : isMoonFloating
    ? 'animate-lunar-float'
    : isActing && spotAction === 'pounce'
    ? 'animate-cat-hop'
    : isActing && spotAction === 'spark'
    ? 'animate-chibi-spin'
    : '';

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

      {/* Dust puffs while running + pawprints/sparkles/moons at click spot */}
      {trails.map((item) =>
        item.kind === 'dust' ? (
          <div
            key={item.id}
            aria-hidden="true"
            className="animate-dust-puff pointer-events-none fixed z-30 h-3.5 w-3.5 rounded-full bg-white/45 blur-[1px]"
            style={{ left: item.x, top: item.y }}
          />
        ) : (
          <div
            key={item.id}
            aria-hidden="true"
            className="animate-float-up pointer-events-none fixed z-30 -translate-x-1/2 -translate-y-1/2 text-base"
            style={{ left: item.x, top: item.y }}
          >
            {item.kind === 'paw' ? '🐾' : item.kind === 'moon' ? '🌙' : '✨'}
          </div>
        )
      )}

      {/* Fixed-Size Cat Box: speech bubble is absolute so showing/hiding NEVER shifts (x, y)! */}
      <div
        data-cat-ui="true"
        className={`fixed left-0 top-0 z-40 h-[98px] w-[102px] ${
          isTraveling ? 'pointer-events-none' : ''
        }`}
        style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }}
      >
        {/* Absolute Speech Bubble above the cat */}
        {quip && (
          <div
            className={`pointer-events-none absolute bottom-full mb-1.5 whitespace-nowrap rounded-2xl border border-white/15 bg-[#161324]/95 px-3 py-1 font-mono text-[11px] font-medium text-white shadow-xl backdrop-blur-md ${
              phase === 'idle' ? 'right-0' : 'left-1/2 -translate-x-1/2'
            }`}
          >
            {quip}
          </div>
        )}

        <div className="group relative h-full w-full">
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

          {/* Chibi Ginger-and-White Cat SVG */}
          <button
            ref={catBtnRef}
            type="button"
            onClick={handlePet}
            aria-label="Pet interactive companion cat"
            title="Click to pet me, or click anywhere on the page!"
            className={`relative block h-full w-full cursor-pointer select-none focus:outline-none ${bodyAnimClass} ${
              !isTraveling && !isActing
                ? 'transition-transform duration-200 hover:scale-105 active:scale-95'
                : ''
            }`}
          >
            <svg
              width="102"
              height="98"
              viewBox="0 0 120 112"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{
                transform: `scaleX(${facing})`,
                transition: 'transform 160ms ease-out, filter 300ms ease-out',
                filter: isMoonFloating
                  ? 'drop-shadow(0 0 12px rgba(254,240,138,0.95)) drop-shadow(0 12px 24px rgba(0,0,0,0.45))'
                  : 'drop-shadow(0 0 1.5px rgba(255,255,255,0.65)) drop-shadow(0 10px 18px rgba(0,0,0,0.45))',
              }}
            >
              {/* Striped Ginger Tail */}
              <g
                className={
                  isTraveling || mood === 'play' || mood === 'happy'
                    ? 'animate-cat-tail-fast'
                    : 'animate-cat-tail'
                }
                style={{ transformOrigin: '88px 82px' }}
              >
                <path
                  d="M88 84 C 102 84, 108 70, 104 58 C 102 53, 94 54, 94 60 C 95 69, 92 75, 86 76"
                  fill="#f7c17a"
                  stroke="#141414"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M96 65 L103 64" stroke="#df9143" strokeWidth="3.2" strokeLinecap="round" />
                <path d="M95 73 L102 74" stroke="#df9143" strokeWidth="3.2" strokeLinecap="round" />
              </g>

              {/* Main Plump Peanut Silhouette */}
              <path
                d="M 27 25
                   C 27 12, 39 14, 46 25
                   Q 56 23, 66 25
                   C 73 14, 85 12, 85 25
                   C 88 33, 91 41, 90 49
                   C 90 56, 84 61, 82 64
                   C 88 72, 91 86, 84 94
                   C 78 100, 67 100, 60 99
                   L 52 99
                   C 45 100, 34 100, 28 94
                   C 21 86, 24 72, 30 64
                   C 28 61, 22 56, 22 49
                   C 21 41, 24 33, 27 25 Z"
                fill="#fffdf9"
              />

              {/* Ginger Top Head & Inverted-V Forehead Mask */}
              <path
                d="M 27 25
                   C 27 12, 39 14, 46 25
                   Q 56 23, 66 25
                   C 73 14, 85 12, 85 25
                   C 88 33, 91 41, 90 49
                   L 75 49
                   L 56 32
                   L 37 49
                   L 22 49
                   C 21 41, 24 33, 27 25 Z"
                fill="#f7c17a"
              />

              {/* Forehead Tabby Stripes */}
              <path d="M51 24 L51 32" stroke="#df9143" strokeWidth="3.6" strokeLinecap="round" />
              <path d="M61 24 L61 32" stroke="#df9143" strokeWidth="3.6" strokeLinecap="round" />

              {/* Inner Ears */}
              <g className={isTraveling ? 'animate-ear-bounce' : ''}>
                <path d="M31 32 C 30 23, 35 21, 40 28 Z" fill="#f9d8c6" />
                <path d="M81 32 C 82 23, 77 21, 72 28 Z" fill="#f9d8c6" />
              </g>

              {/* Ginger Tummy Side Patches */}
              <path d="M24 74 C 31 74, 33 84, 26 88 C 23 84, 23 78, 24 74 Z" fill="#f7c17a" />
              <path d="M88 74 C 81 74, 79 84, 86 88 C 89 84, 89 78, 88 74 Z" fill="#f7c17a" />

              {/* Bold Chibi Black Outline */}
              <path
                d="M 27 25
                   C 27 12, 39 14, 46 25
                   Q 56 23, 66 25
                   C 73 14, 85 12, 85 25
                   C 88 33, 91 41, 90 49
                   C 90 56, 84 61, 82 64
                   C 88 72, 91 86, 84 94
                   C 79 99, 71 100, 64 99
                   M 48 99
                   C 41 100, 33 99, 28 94
                   C 21 86, 24 72, 30 64
                   C 28 61, 22 56, 22 49
                   C 21 41, 24 33, 27 25"
                stroke="#141414"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />

              {/* Animated Left & Right Paws */}
              <g className={isTraveling ? 'animate-paw-a' : ''}>
                <path
                  d="M 35 84 C 34 96, 39 101, 45 101 C 50 101, 52 96, 51 86"
                  fill="#fffdf9"
                  stroke="#141414"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                />
                <circle cx="43" cy="97" r="1.4" fill="#9a8d82" />
              </g>

              <g className={isTraveling ? 'animate-paw-b' : ''}>
                <path
                  d="M 61 86 C 60 96, 62 101, 67 101 C 73 101, 78 96, 77 84"
                  fill="#fffdf9"
                  stroke="#141414"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                />
                <circle cx="69" cy="97" r="1.4" fill="#9a8d82" />
              </g>

              {/* Face Group */}
              <g style={{ transform: headTilt, transformOrigin: '56px 50px', transition: 'transform 140ms ease-out' }}>
                <ellipse cx="34" cy="56" rx="5.5" ry="3.8" fill="#fdd8c5" />
                <ellipse cx="78" cy="56" rx="5.5" ry="3.8" fill="#fdd8c5" />

                {mood === 'nap' ? (
                  <>
                    <path d="M36 51 Q 41 54, 46 51" stroke="#141414" strokeWidth="3.2" strokeLinecap="round" />
                    <path d="M66 51 Q 71 54, 76 51" stroke="#141414" strokeWidth="3.2" strokeLinecap="round" />
                  </>
                ) : isMoonFloating ? (
                  <>
                    {/* Glowing Star-Struck Moon Eyes */}
                    <path
                      d="M41 44 L42.7 48.5 L47.2 50 L42.7 51.5 L41 56 L39.3 51.5 L34.8 50 L39.3 48.5 Z"
                      fill="#f59e0b"
                      stroke="#141414"
                      strokeWidth="1.4"
                    />
                    <path
                      d="M71 44 L72.7 48.5 L77.2 50 L72.7 51.5 L71 56 L69.3 51.5 L64.8 50 L69.3 48.5 Z"
                      fill="#f59e0b"
                      stroke="#141414"
                      strokeWidth="1.4"
                    />
                  </>
                ) : showHappyEyes ? (
                  <>
                    <path d="M36 52 Q 41 45, 46 52" stroke="#141414" strokeWidth="3.4" strokeLinecap="round" />
                    <path d="M66 52 Q 71 45, 76 52" stroke="#141414" strokeWidth="3.4" strokeLinecap="round" />
                  </>
                ) : blinking ? (
                  <>
                    <line x1="36" y1="51" x2="46" y2="51" stroke="#141414" strokeWidth="3.2" strokeLinecap="round" />
                    <line x1="66" y1="51" x2="76" y2="51" stroke="#141414" strokeWidth="3.2" strokeLinecap="round" />
                  </>
                ) : (
                  <>
                    <circle
                      cx={41 + eyeOffset.x * facing}
                      cy={50 + eyeOffset.y}
                      r={mood === 'play' ? 5.8 : 5.2}
                      fill="#141414"
                    />
                    <circle
                      cx={71 + eyeOffset.x * facing}
                      cy={50 + eyeOffset.y}
                      r={mood === 'play' ? 5.8 : 5.2}
                      fill="#141414"
                    />
                    <circle cx={39.5 + eyeOffset.x * facing} cy={48.2 + eyeOffset.y} r="1.4" fill="#ffffff" fillOpacity="0.9" />
                    <circle cx={69.5 + eyeOffset.x * facing} cy={48.2 + eyeOffset.y} r="1.4" fill="#ffffff" fillOpacity="0.9" />
                  </>
                )}

                <ellipse cx="56" cy="52" rx="2.4" ry="1.4" fill="#f4b4a8" />
                <path
                  d="M49 56 Q 52.5 60, 56 55 Q 59.5 60, 63 55"
                  stroke="#141414"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />

                <path d="M12 48 L24 50 M13 55 L24 54" stroke="#141414" strokeWidth="3" strokeLinecap="round" />
                <path d="M100 48 L88 50 M99 55 L88 54" stroke="#141414" strokeWidth="3" strokeLinecap="round" />
              </g>
            </svg>
          </button>
        </div>
      </div>

      {/* Home Corner Mode Dock */}
      <div
        ref={dockRef}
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
