import { useEffect, useRef } from 'react';

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  hue: number;
  size: number;
}

export function CursorHueAura() {
  const glowRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const target = { x: window.innerWidth * 0.55, y: window.innerHeight * 0.35 };
    const current = { x: target.x, y: target.y };
    let hue = 18;
    let rafId = 0;
    const particles: BurstParticle[] = [];

    const onPointerMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };

    const onPointerDown = (e: PointerEvent) => {
      // Spawn a subtle joyful burst of hue sparks on click
      const baseHue = Math.round(((e.clientX / window.innerWidth) * 240 + (e.clientY / window.innerHeight) * 120) % 360);
      for (let i = 0; i < 10; i++) {
        const angle = (Math.PI * 2 * i) / 10 + Math.random() * 0.35;
        const speed = 1.4 + Math.random() * 2.4;
        particles.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.6,
          life: 0,
          maxLife: 28 + Math.random() * 14,
          hue: (baseHue + i * 18) % 360,
          size: 2.5 + Math.random() * 2.5,
        });
      }
    };

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d') ?? null;

    const resizeCanvas = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();

    const tick = () => {
      current.x += (target.x - current.x) * 0.14;
      current.y += (target.y - current.y) * 0.14;

      // Hue shifts fluidly with cursor position + gentle time drift
      const nx = current.x / Math.max(1, window.innerWidth);
      const ny = current.y / Math.max(1, window.innerHeight);
      hue = (nx * 260 + ny * 120 + performance.now() * 0.015) % 360;
      const hue2 = (hue + 58) % 360;

      if (glowRef.current) {
        glowRef.current.style.background = `
          radial-gradient(460px circle at ${current.x}px ${current.y}px, hsla(${hue.toFixed(0)}, 92%, 58%, 0.18), transparent 62%),
          radial-gradient(240px circle at ${current.x + 28}px ${current.y - 24}px, hsla(${hue2.toFixed(0)}, 95%, 62%, 0.14), transparent 65%)
        `;
      }

      if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.06;
          p.life += 1;
          const alpha = Math.max(0, 1 - p.life / p.maxLife);

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${p.hue}, 92%, 60%, ${alpha * 0.85})`;
          ctx.fill();

          if (p.life >= p.maxLife) {
            particles.splice(i, 1);
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('resize', resizeCanvas);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <>
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30"
      />
    </>
  );
}
