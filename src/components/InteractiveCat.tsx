import { useEffect, useRef, useState } from 'react';
import { Moon, Sparkles, X } from 'lucide-react';

type CatMood = 'awake' | 'happy' | 'play' | 'nap';

const QUIPS = [
  'purr~ ♡',
  'exploring @picsbyishant 📸',
  '9.68 CGPA energy ✨',
  'catch that hue trail!',
  'C++ & Unity mode 🎮',
  'say hi in Contact 💌',
];

export function InteractiveCat() {
  const catRef = useRef<HTMLButtonElement>(null);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [mood, setMood] = useState<CatMood>('awake');
  const [blinking, setBlinking] = useState(false);
  const [quip, setQuip] = useState<string | null>('meow! move your cursor 🐾');
  const [hearts, setHearts] = useState<number[]>([]);
  const [minimized, setMinimized] = useState(false);
  const [laserPos, setLaserPos] = useState({ x: -100, y: -100 });
  const quipIndex = useRef(0);
  const heartId = useRef(1);
  const happyTimeout = useRef<number | null>(null);
  const quipTimeout = useRef<number | null>(null);

  // Dismiss initial greeting after a few seconds
  useEffect(() => {
    quipTimeout.current = window.setTimeout(() => setQuip(null), 4500);
    return () => {
      if (quipTimeout.current) clearTimeout(quipTimeout.current);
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

  // Track pointer for eye pupils + play-mode laser pointer
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (mood === 'play') {
        setLaserPos({ x: e.clientX, y: e.clientY });
      }
      if (!catRef.current || mood === 'nap') return;

      const rect = catRef.current.getBoundingClientRect();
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

  const showQuip = (text: string) => {
    setQuip(text);
    if (quipTimeout.current) clearTimeout(quipTimeout.current);
    quipTimeout.current = window.setTimeout(() => setQuip(null), 3000);
  };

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

    const nextQuip = QUIPS[quipIndex.current % QUIPS.length];
    quipIndex.current += 1;
    showQuip(nextQuip);

    const id = heartId.current++;
    setHearts((prev) => [...prev.slice(-4), id]);
    window.setTimeout(() => {
      setHearts((prev) => prev.filter((item) => item !== id));
    }, 1100);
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
      setMood('nap');
      setEyeOffset({ x: 0, y: 0 });
      showQuip('zZz...');
    }
  };

  if (minimized) {
    return (
      <button
        type="button"
        onClick={() => setMinimized(false)}
        aria-label="Wake companion cat"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#10121a]/95 px-3.5 py-2 font-mono text-xs text-white shadow-xl backdrop-blur-md transition-transform hover:scale-105 cursor-pointer"
      >
        <span>🐾</span>
        <span>Cat</span>
      </button>
    );
  }

  const headTilt =
    mood === 'play'
      ? `translate(${(eyeOffset.x * 0.7).toFixed(1)}px, ${(eyeOffset.y * 0.5).toFixed(1)}px)`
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

      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-1.5 sm:bottom-5 sm:right-5">
        {/* Speech Bubble */}
        {quip && (
          <div className="rounded-2xl rounded-br-sm border border-white/15 bg-[#10121a]/95 px-3 py-1.5 font-mono text-[11px] font-medium text-white shadow-xl backdrop-blur-md">
            {quip}
          </div>
        )}

        {/* Interactive Cat Card Container */}
        <div className="group relative flex flex-col items-center">
          {/* Floating Hearts */}
          <div className="pointer-events-none absolute -top-4 inset-x-0 flex justify-center">
            {hearts.map((id) => (
              <span
                key={id}
                className="animate-float-up text-accent absolute text-sm font-bold"
              >
                ♥
              </span>
            ))}
          </div>

          {/* Close/Minimize Button */}
          <button
            type="button"
            onClick={() => setMinimized(true)}
            aria-label="Minimize companion cat"
            className="absolute -right-1 -top-1 z-20 flex h-5 w-5 items-center justify-center rounded-full border border-white/20 bg-[#10121a] text-zinc-300 opacity-0 transition-opacity group-hover:opacity-100 hover:text-white cursor-pointer"
          >
            <X className="h-3 w-3" />
          </button>

          {/* Clickable SVG Cat */}
          <button
            ref={catRef}
            type="button"
            onClick={handlePet}
            aria-label="Pet interactive companion cat"
            title="Click to pet me!"
            className="relative cursor-pointer select-none focus:outline-none transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            <svg
              width="98"
              height="92"
              viewBox="0 0 112 106"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-[0_10px_18px_rgba(0,0,0,0.35)]"
            >
              {/* Wagging Tail */}
              <path
                d="M76 78 C 94 74, 102 58, 94 45 C 90 39, 84 44, 88 51 C 92 59, 86 68, 74 71"
                stroke="#ffffff"
                strokeOpacity="0.85"
                strokeWidth="9"
                strokeLinecap="round"
                className={mood === 'play' || mood === 'happy' ? 'animate-cat-tail-fast' : 'animate-cat-tail'}
              />
              <path
                d="M76 78 C 94 74, 102 58, 94 45 C 90 39, 84 44, 88 51 C 92 59, 86 68, 74 71"
                stroke="#181a24"
                strokeWidth="6.5"
                strokeLinecap="round"
                className={mood === 'play' || mood === 'happy' ? 'animate-cat-tail-fast' : 'animate-cat-tail'}
              />

              {/* Body Outline + Coat */}
              <ellipse cx="52" cy="74" rx="26" ry="20" fill="#181a24" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="2" />
              {/* White Tuxedo Chest */}
              <ellipse cx="50" cy="78" rx="12" ry="13" fill="#f6f4ef" />

              {/* Paws */}
              <ellipse cx="40" cy="91" rx="7" ry="4.5" fill="#f6f4ef" stroke="#181a24" strokeWidth="1.5" />
              <ellipse cx="62" cy="91" rx="7" ry="4.5" fill="#f6f4ef" stroke="#181a24" strokeWidth="1.5" />

              {/* Accent Collar + Bell */}
              <path d="M35 61 Q 50 67, 65 61" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
              <circle cx="50" cy="66" r="3.5" fill="#fbbf24" stroke="#181a24" strokeWidth="1.2" />

              {/* Head Group (subtle tilt in play mode) */}
              <g style={{ transform: headTilt, transition: 'transform 120ms ease-out' }}>
                {/* Left & Right Ears */}
                <path d="M27 40 L23 15 L43 28 Z" fill="#181a24" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="2" strokeLinejoin="round" />
                <path d="M73 40 L77 15 L57 28 Z" fill="#181a24" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="2" strokeLinejoin="round" />
                {/* Inner Pink Ears */}
                <path d="M29 35 L27 21 L39 29 Z" fill="#fb7185" fillOpacity="0.75" />
                <path d="M71 35 L73 21 L61 29 Z" fill="#fb7185" fillOpacity="0.75" />

                {/* Head */}
                <ellipse cx="50" cy="43" rx="25" ry="21" fill="#181a24" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="2" />

                {/* Eyes */}
                {mood === 'nap' ? (
                  <>
                    <path d="M35 43 Q 39 46, 43 43" stroke="#f6f4ef" strokeWidth="2.2" strokeLinecap="round" />
                    <path d="M57 43 Q 61 46, 65 43" stroke="#f6f4ef" strokeWidth="2.2" strokeLinecap="round" />
                  </>
                ) : mood === 'happy' ? (
                  <>
                    <path d="M35 44 Q 39 38, 43 44" stroke="#f6f4ef" strokeWidth="2.4" strokeLinecap="round" />
                    <path d="M57 44 Q 61 38, 65 44" stroke="#f6f4ef" strokeWidth="2.4" strokeLinecap="round" />
                  </>
                ) : blinking ? (
                  <>
                    <line x1="35" y1="43" x2="43" y2="43" stroke="#f6f4ef" strokeWidth="2.2" strokeLinecap="round" />
                    <line x1="57" y1="43" x2="65" y2="43" stroke="#f6f4ef" strokeWidth="2.2" strokeLinecap="round" />
                  </>
                ) : (
                  <>
                    {/* Sclera */}
                    <circle cx="39" cy="43" r="6" fill="#fef3c7" />
                    <circle cx="61" cy="43" r="6" fill="#fef3c7" />
                    {/* Cursor-tracking Pupils */}
                    <circle
                      cx={39 + eyeOffset.x}
                      cy={43 + eyeOffset.y}
                      r={mood === 'play' ? 3.8 : 3.1}
                      fill="#09090b"
                    />
                    <circle
                      cx={61 + eyeOffset.x}
                      cy={43 + eyeOffset.y}
                      r={mood === 'play' ? 3.8 : 3.1}
                      fill="#09090b"
                    />
                    {/* Eye Sparkles */}
                    <circle cx={38 + eyeOffset.x * 0.6} cy={41.5 + eyeOffset.y * 0.6} r="1.2" fill="#ffffff" />
                    <circle cx={60 + eyeOffset.x * 0.6} cy={41.5 + eyeOffset.y * 0.6} r="1.2" fill="#ffffff" />
                  </>
                )}

                {/* Blush */}
                <ellipse cx="32" cy="49" rx="3.2" ry="1.8" fill="#fb7185" fillOpacity="0.55" />
                <ellipse cx="68" cy="49" rx="3.2" ry="1.8" fill="#fb7185" fillOpacity="0.55" />

                {/* Nose & Smile */}
                <polygon points="48,48 52,48 50,51" fill="#fb7185" />
                <path d="M46 53 Q 48 55, 50 52 Q 52 55, 54 53" stroke="#f6f4ef" strokeWidth="1.6" strokeLinecap="round" fill="none" />

                {/* Whiskers */}
                <path d="M22 45 L31 46 M21 50 L31 49" stroke="#d4d4d8" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M78 45 L69 46 M79 50 L69 49" stroke="#d4d4d8" strokeWidth="1.2" strokeLinecap="round" />
              </g>
            </svg>
          </button>

          {/* Mini Mode Pills */}
          <div className="mt-0.5 flex items-center gap-1 rounded-full border border-white/15 bg-[#10121a]/95 p-1 text-[10px] shadow-lg backdrop-blur-md">
            <button
              type="button"
              onClick={togglePlay}
              aria-pressed={mood === 'play'}
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono transition-colors cursor-pointer ${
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
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono transition-colors cursor-pointer ${
                mood === 'nap'
                  ? 'bg-white/20 font-bold text-white'
                  : 'text-zinc-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Moon className="h-2.5 w-2.5" />
              <span>Nap</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
