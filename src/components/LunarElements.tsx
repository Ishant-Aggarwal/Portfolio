import { useEffect, useRef, useState } from 'react';

/** Deterministic hash & 3D value noise for realistic lunar maria & highlands */
function hash3(x: number, y: number, z: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

function noise3(x: number, y: number, z: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iz = Math.floor(z);
  const fx = smoothstep(x - ix);
  const fy = smoothstep(y - iy);
  const fz = smoothstep(z - iz);

  const c000 = hash3(ix, iy, iz);
  const c100 = hash3(ix + 1, iy, iz);
  const c010 = hash3(ix, iy + 1, iz);
  const c110 = hash3(ix + 1, iy + 1, iz);
  const c001 = hash3(ix, iy, iz + 1);
  const c101 = hash3(ix + 1, iy, iz + 1);
  const c011 = hash3(ix, iy + 1, iz + 1);
  const c111 = hash3(ix + 1, iy + 1, iz + 1);

  const x00 = lerp(c000, c100, fx);
  const x10 = lerp(c010, c110, fx);
  const x01 = lerp(c001, c101, fx);
  const x11 = lerp(c011, c111, fx);

  return lerp(lerp(x00, x10, fy), lerp(x01, x11, fy), fz);
}

function fbm3(x: number, y: number, z: number, octaves = 5): number {
  let value = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    value += amp * noise3(x * freq, y * freq, z * freq);
    freq *= 2.04;
    amp *= 0.5;
  }
  return value;
}

interface Crater {
  x: number;
  y: number;
  r: number;
  depth: number;
}

function createCraters(): Crater[] {
  const craters: Crater[] = [];
  for (let i = 0; i < 110; i++) {
    const a = hash3(i * 1.3, 4.7, 9.1) * Math.PI * 2;
    const rad = Math.sqrt(hash3(i * 2.1, 8.3, 1.7)) * 0.92;
    const sizeRand = hash3(i * 3.7, 2.9, 5.3);
    const r = i < 8 ? 0.09 + sizeRand * 0.11 : 0.018 + Math.pow(sizeRand, 2.2) * 0.075;
    craters.push({
      x: Math.cos(a) * rad,
      y: Math.sin(a) * rad,
      r,
      depth: i < 8 ? 0.42 : 0.28 + sizeRand * 0.25,
    });
  }
  return craters;
}

const LUNAR_CRATERS = createCraters();

function RealisticMoonCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 440;
    const cx = size / 2;
    const cy = size / 2;
    const radius = 148;

    // Sunlight direction (gibbous-to-crescent dramatic angle highlighting craters along terminator)
    const lx = -0.82;
    const ly = -0.26;
    const lz = 0.51;

    const img = ctx.createImageData(size, size);
    const data = img.data;

    for (let py = 0; py < size; py++) {
      for (let px = 0; px < size; px++) {
        const dx = (px - cx) / radius;
        const dy = (py - cy) / radius;
        const distSq = dx * dx + dy * dy;
        const idx = (py * size + px) * 4;

        if (distSq > 1.0) {
          // Soft outer atmospheric moonlight halo near lit limb
          const dist = Math.sqrt(distSq);
          if (dist < 1.38) {
            const halo = Math.pow(1 - (dist - 1) / 0.38, 2.4);
            const sunFacing = Math.max(0.15, (dx * lx + dy * ly) * 0.5 + 0.55);
            const alpha = halo * sunFacing * 48;
            data[idx] = 248;
            data[idx + 1] = 236;
            data[idx + 2] = 205;
            data[idx + 3] = Math.min(255, alpha);
          }
          continue;
        }

        const nz = Math.sqrt(Math.max(0, 1 - distSq));
        let nx = dx;
        let ny = dy;
        let nzz = nz;

        // Large-scale lunar maria (dark basalt plains) + highland regolith texture
        const mariaNoise = fbm3(nx * 2.2 + 1.4, ny * 2.2 - 0.8, nzz * 2.2 + 0.5, 5);
        const microDetail = fbm3(nx * 14.0, ny * 14.0, nzz * 14.0, 3);
        const mariaMask = smoothstep(Math.min(1, Math.max(0, (mariaNoise - 0.34) * 2.3)));

        // Base albedo: darker basaltic maria (~0.42) vs bright dusty highlands (~0.92)
        let albedo = lerp(0.36, 0.94, mariaMask) * (0.86 + microDetail * 0.28);

        // Micro relief normal perturbation
        nx += (microDetail - 0.5) * 0.14;
        ny += (fbm3(nx * 14 + 4.1, ny * 14, nzz * 14, 2) - 0.5) * 0.14;

        // Crater rim & bowl shading
        for (let i = 0; i < LUNAR_CRATERS.length; i++) {
          const c = LUNAR_CRATERS[i];
          const cdx = dx - c.x;
          const cdy = dy - c.y;
          const cr2 = cdx * cdx + cdy * cdy;
          const maxR = c.r * 1.25;
          if (cr2 < maxR * maxR) {
            const d = Math.sqrt(cr2) / c.r;
            if (d > 0.001) {
              const ux = cdx / (d * c.r);
              const uy = cdy / (d * c.r);
              if (d < 0.82) {
                // Concave crater floor
                const slope = (d / 0.82) * c.depth * 0.65;
                nx -= ux * slope;
                ny -= uy * slope;
                albedo *= 0.94;
              } else if (d < 1.18) {
                // Raised sunlit/shadowed crater rim
                const rim = Math.sin(((d - 0.82) / 0.36) * Math.PI) * c.depth * 0.72;
                nx += ux * rim;
                ny += uy * rim;
                albedo *= 1.07;
              }
            }
          }
        }

        // Normalize perturbed surface normal
        const nLen = Math.hypot(nx, ny, nzz) || 1;
        nx /= nLen;
        ny /= nLen;
        nzz /= nLen;

        // Lunar Lommel-Seeliger / powdery regolith diffuse reflectance
        const rawDot = nx * lx + ny * ly + nzz * lz;
        const sunDot = Math.max(0, rawDot);
        const regolith = sunDot > 0 ? Math.pow(sunDot, 0.72) * (0.85 + 0.15 / (nz + 0.35)) : 0;

        // Subtle cool earthshine on the unlit side of the moon
        const earthshine = 0.052 * (0.55 + 0.45 * nz);
        const lit = regolith * albedo + earthshine * albedo;

        // Crisp anti-aliased limb edge
        const edgeAlpha = distSq > 0.975 ? Math.max(0, (1 - distSq) / 0.025) : 1;

        // Subtle warm-ivory moonlight on lit regolith, cool slate-blue on earthshine
        const rCol = Math.min(255, (lit * 246 + earthshine * 110) * 1.02);
        const gCol = Math.min(255, lit * 238 + earthshine * 124);
        const bCol = Math.min(255, lit * 222 + earthshine * 158);

        data[idx] = rCol;
        data[idx + 1] = gCol;
        data[idx + 2] = bCol;
        data[idx + 3] = Math.round(edgeAlpha * 242);
      }
    }

    ctx.putImageData(img, 0, 0);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={440}
      height={440}
      className="h-[115px] w-[115px] sm:h-[148px] sm:w-[148px]"
    />
  );
}

export function HeroMoon() {
  const [moonMagic, setMoonMagic] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const onLunarMagic = () => {
      setMoonMagic(true);
      setRippleKey((k) => k + 1);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setMoonMagic(false), 2600);
    };

    window.addEventListener('lunar-cat-magic', onLunarMagic);
    return () => {
      window.removeEventListener('lunar-cat-magic', onLunarMagic);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div
      id="hero-moon"
      data-moon-target="true"
      title="Click the moon for a kitty surprise!"
      className={`group absolute right-4 top-16 z-10 cursor-pointer transition-all duration-500 sm:right-auto sm:left-[55%] sm:top-20 sm:-translate-x-1/2 ${
        moonMagic ? 'scale-110 opacity-100' : 'opacity-85 hover:scale-105 hover:opacity-100'
      }`}
    >
      <div className="relative flex items-center justify-center">
        {/* Soft Lunar Halo (blooms warmly when kitty visits the Moon) */}
        <div
          className={`pointer-events-none absolute rounded-full blur-2xl transition-all duration-700 ${
            moonMagic ? 'h-56 w-56 opacity-75' : 'h-40 w-40 opacity-30 group-hover:opacity-50'
          }`}
          style={{
            background: moonMagic
              ? 'radial-gradient(circle, rgba(254, 240, 138, 0.8), rgba(255, 107, 74, 0.35) 55%, transparent 75%)'
              : 'radial-gradient(circle, rgba(254, 243, 199, 0.55), rgba(139, 92, 246, 0.16) 60%, transparent 75%)',
          }}
        />

        {/* Expanding Moonbeam Ripple Ring & Shooting Stars on Cat Arrival */}
        {moonMagic && (
          <div key={rippleKey} className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="animate-moon-ripple absolute h-36 w-36 rounded-full border-2 border-amber-200/80" />
            <span
              className="animate-moon-ripple absolute h-36 w-36 rounded-full border border-white/60"
              style={{ animationDelay: '220ms' }}
            />
            <span
              className="animate-shooting-star absolute -right-12 -top-6 h-0.5 w-14 -rotate-[32deg] rounded-full bg-gradient-to-l from-transparent via-amber-100 to-white shadow-[0_0_8px_#fef3c7]"
            />
            <span
              className="animate-shooting-star absolute -left-8 -top-10 h-0.5 w-10 -rotate-[32deg] rounded-full bg-gradient-to-l from-transparent via-amber-200 to-white shadow-[0_0_8px_#fde68a]"
              style={{ animationDelay: '180ms' }}
            />
            <span
              className="animate-shooting-star absolute right-2 -top-12 h-0.5 w-12 -rotate-[32deg] rounded-full bg-gradient-to-l from-transparent via-rose-200 to-white shadow-[0_0_8px_#fecdd3]"
              style={{ animationDelay: '340ms' }}
            />
          </div>
        )}

        <RealisticMoonCanvas />
      </div>
    </div>
  );
}

export function LunarBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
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
      <div className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 backdrop-blur-sm">
        {/* Realistic shaded mini lunar phase spheres */}
        <span
          className="h-2.5 w-2.5 rounded-full border border-white/25 bg-[#12101c]"
          style={{ boxShadow: 'inset -3px 0 3px rgba(254,243,199,0.22)' }}
        />
        <span
          className="h-2.5 w-2.5 rounded-full bg-[#12101c]"
          style={{ boxShadow: 'inset -4px -1px 0 0 rgba(246,232,199,0.88)' }}
        />
        <span
          className="h-3 w-3 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 38% 35%, #fff8e7 0%, #d9ceb5 58%, #7a736b 100%)',
            boxShadow: '0 0 10px rgba(254, 243, 199, 0.45)',
          }}
        />
        <span
          className="h-2.5 w-2.5 rounded-full bg-[#12101c]"
          style={{ boxShadow: 'inset 4px -1px 0 0 rgba(246,232,199,0.88)' }}
        />
        <span
          className="h-2.5 w-2.5 rounded-full border border-white/25 bg-[#12101c]"
          style={{ boxShadow: 'inset 3px 0 3px rgba(254,243,199,0.22)' }}
        />
      </div>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-white/12 to-white/15" />
    </div>
  );
}
