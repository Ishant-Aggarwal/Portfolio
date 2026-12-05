export function LunarBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Luminous Crescent Moon + Orbit Ring in Upper Right Sky */}
      <div className="absolute -right-10 top-14 opacity-40 sm:right-8 sm:top-20 sm:opacity-50">
        <svg
          width="220"
          height="220"
          viewBox="0 0 220 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="moon-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fde68a" stopOpacity="0.28" />
              <stop offset="65%" stopColor="var(--accent)" stopOpacity="0.08" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="crescent-fill" x1="65" y1="50" x2="150" y2="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fef3c7" />
              <stop offset="100%" stopColor="#f7c17a" />
            </linearGradient>
          </defs>

          <circle cx="110" cy="110" r="102" fill="url(#moon-glow)" />
          <circle
            cx="110"
            cy="110"
            r="76"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
            strokeDasharray="3 6"
          />

          {/* Crescent Moon */}
          <path
            d="M126 56 C96 58, 74 84, 76 116 C78 146, 104 168, 136 164 C112 156, 98 134, 100 108 C102 84, 112 67, 126 56 Z"
            fill="url(#crescent-fill)"
            fillOpacity="0.88"
          />

          {/* 4-point star sparkles */}
          <path
            d="M154 68 L156 75 L163 77 L156 79 L154 86 L152 79 L145 77 L152 75 Z"
            fill="#fef3c7"
            className="animate-twinkle"
            style={{ transformOrigin: '154px 77px' }}
          />
          <circle cx="52" cy="80" r="1.6" fill="#fef3c7" className="animate-twinkle-slow" />
          <circle cx="164" cy="138" r="1.4" fill="#fef3c7" className="animate-twinkle" />
        </svg>
      </div>

      {/* Subtle Ambient Stars Scattered Across Sky */}
      <svg
        className="absolute inset-0 h-full w-full opacity-45"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="10%" cy="18%" r="1.3" fill="#fef3c7" className="animate-twinkle" />
        <circle cx="24%" cy="9%" r="1.1" fill="#ffffff" className="animate-twinkle-slow" />
        <circle cx="48%" cy="14%" r="1.4" fill="#fde68a" className="animate-twinkle" />
        <circle cx="62%" cy="28%" r="1.1" fill="#ffffff" className="animate-twinkle-slow" />
        <circle cx="15%" cy="54%" r="1.3" fill="#fef3c7" className="animate-twinkle-slow" />
        <circle cx="88%" cy="62%" r="1.5" fill="#fde68a" className="animate-twinkle" />
        <circle cx="42%" cy="84%" r="1.2" fill="#ffffff" className="animate-twinkle-slow" />
      </svg>
    </div>
  );
}

export function LunarDivider() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex max-w-6xl items-center gap-4 px-4 sm:px-6"
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/12 to-white/15" />
      <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 backdrop-blur-sm">
        {/* 5 miniature lunar phases */}
        <svg width="88" height="14" viewBox="0 0 88 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* New / thin rim */}
          <circle cx="7" cy="7" r="4.5" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          {/* Waxing crescent */}
          <path d="M26 2.5 C23.5 3.2, 22.2 5.2, 22.5 7.4 C22.8 9.6, 24.4 11.1, 26.5 11.4 C24.9 10.6, 24.2 8.9, 24.4 7 C24.6 5.2, 25.2 3.5, 26 2.5 Z" fill="#fde68a" fillOpacity="0.85" />
          {/* Full moon accent */}
          <circle cx="44" cy="7" r="4.8" fill="var(--accent)" fillOpacity="0.85" />
          {/* Waning crescent */}
          <path d="M62 2.5 C64.5 3.2, 65.8 5.2, 65.5 7.4 C65.2 9.6, 63.6 11.1, 61.5 11.4 C63.1 10.6, 63.8 8.9, 63.6 7 C63.4 5.2, 62.8 3.5, 62 2.5 Z" fill="#fde68a" fillOpacity="0.85" />
          {/* Star dot */}
          <circle cx="81" cy="7" r="2" fill="rgba(255,255,255,0.45)" />
        </svg>
      </div>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-white/12 to-white/15" />
    </div>
  );
}
