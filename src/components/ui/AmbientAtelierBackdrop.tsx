import { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

interface FloatingShard {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  spin: number;
  kind: 'diamond' | 'bracket' | 'ring' | 'dot';
  neo: boolean;
}

export function AmbientAtelierBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let scrollY = window.scrollY;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const count = width < 768 ? 20 : 38;
    const shards: FloatingShard[] = Array.from({ length: count }, (_, i) => {
      const inLeftMargin = i % 3 === 0;
      const inRightMargin = i % 3 === 1;
      const nx = inLeftMargin
        ? ((i * 37) % 24) / 100
        : inRightMargin
          ? 0.76 + ((i * 29) % 23) / 100
          : 0.2 + ((i * 53) % 60) / 100;
      const ny = ((i * 41) % 100) / 100;
      const kinds: FloatingShard['kind'][] = ['diamond', 'bracket', 'ring', 'dot'];

      return {
        x: nx * width,
        y: ny * height,
        vx: (i % 2 === 0 ? 1 : -1) * (0.14 + (i % 5) * 0.04),
        vy: (i % 3 === 0 ? -1 : 1) * (0.1 + (i % 4) * 0.035),
        size: 3 + (i % 4) * 1.5,
        angle: (i * 0.6) % (Math.PI * 2),
        spin: (i % 2 === 0 ? 1 : -1) * 0.006,
        kind: kinds[i % kinds.length],
        neo: i % 2 === 0,
      };
    });

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerOut = () => {
      pointer.active = false;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('mouseout', onPointerOut, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const colors =
      theme === 'dark'
        ? {
            neoStroke: 'rgba(0, 229, 153, 0.44)',
            neoFill: 'rgba(0, 229, 153, 0.24)',
            cyanStroke: 'rgba(34, 211, 238, 0.38)',
            cyanFill: 'rgba(34, 211, 238, 0.22)',
            linkNeo: 'rgba(0, 229, 153, 0.18)',
            linkCursor: 'rgba(0, 229, 153, 0.34)',
            cursorRing: 'rgba(34, 211, 238, 0.24)',
          }
        : {
            neoStroke: 'rgba(0, 163, 108, 0.36)',
            neoFill: 'rgba(0, 163, 108, 0.20)',
            cyanStroke: 'rgba(2, 132, 199, 0.34)',
            cyanFill: 'rgba(2, 132, 199, 0.18)',
            linkNeo: 'rgba(0, 163, 108, 0.15)',
            linkCursor: 'rgba(0, 163, 108, 0.28)',
            cursorRing: 'rgba(2, 132, 199, 0.22)',
          };

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const parallaxOffset = scrollY * 0.14;
      const rendered: { x: number; y: number; shard: FloatingShard }[] = [];

      for (let i = 0; i < shards.length; i += 1) {
        const s = shards[i];
        if (!reducedMotion) {
          s.x += s.vx;
          s.y += s.vy;
          s.angle += s.spin;

          if (s.x < -20) s.x = width + 20;
          if (s.x > width + 20) s.x = -20;
          if (s.y < -20) s.y = height + 20;
          if (s.y > height + 20) s.y = -20;
        }

        let drawX = s.x;
        let drawY = (((s.y - parallaxOffset) % height) + height) % height;

        if (pointer.active && !reducedMotion) {
          const dx = pointer.x - drawX;
          const dy = pointer.y - drawY;
          const dist = Math.hypot(dx, dy);
          if (dist < 210 && dist > 8) {
            const targetOrbit = 48;
            const factor = (1 - dist / 210) * 0.32;
            const desiredX = pointer.x - (dx / dist) * targetOrbit;
            const desiredY = pointer.y - (dy / dist) * targetOrbit;
            drawX += (desiredX - drawX) * factor;
            drawY += (desiredY - drawY) * factor;
          }
        }

        rendered.push({ x: drawX, y: drawY, shard: s });
      }

      for (let i = 0; i < rendered.length; i += 1) {
        const a = rendered[i];

        if (pointer.active && !reducedMotion) {
          const dCursor = Math.hypot(pointer.x - a.x, pointer.y - a.y);
          if (dCursor < 165) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = colors.linkCursor;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }

        for (let j = i + 1; j < rendered.length; j += 1) {
          const b = rendered[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 135) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = colors.linkNeo;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      if (pointer.active && !reducedMotion) {
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 46, 0, Math.PI * 2);
        ctx.strokeStyle = colors.cursorRing;
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 6]);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      for (let i = 0; i < rendered.length; i += 1) {
        const { x, y, shard } = rendered[i];
        const stroke = shard.neo ? colors.neoStroke : colors.cyanStroke;
        const fill = shard.neo ? colors.neoFill : colors.cyanFill;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(shard.angle);
        ctx.strokeStyle = stroke;
        ctx.fillStyle = fill;
        ctx.lineWidth = 1.2;

        if (shard.kind === 'diamond') {
          const r = shard.size;
          ctx.beginPath();
          ctx.moveTo(0, -r);
          ctx.lineTo(r, 0);
          ctx.lineTo(0, r);
          ctx.lineTo(-r, 0);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (shard.kind === 'bracket') {
          const r = shard.size;
          ctx.beginPath();
          ctx.moveTo(-r, -r * 0.4);
          ctx.lineTo(-r, -r);
          ctx.lineTo(-r * 0.4, -r);
          ctx.moveTo(r, r * 0.4);
          ctx.lineTo(r, r);
          ctx.lineTo(r * 0.4, r);
          ctx.stroke();
        } else if (shard.kind === 'ring') {
          ctx.beginPath();
          ctx.arc(0, 0, shard.size * 0.85, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, shard.size * 0.48, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('mouseout', onPointerOut);
      window.removeEventListener('scroll', onScroll);
    };
  }, [theme]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Cool Neo-Emerald, Cyber-Cyan & Electric Indigo Volumetric Ambient Washes */}
      <div
        className="ambient-aurora-neo absolute -top-32 -left-24 h-[520px] w-[560px] rounded-full opacity-80"
        style={{
          background:
            'radial-gradient(circle, var(--aurora-neo) 0%, transparent 70%)',
        }}
      />
      <div
        className="ambient-aurora-cyan absolute top-[34%] -right-28 h-[560px] w-[600px] rounded-full opacity-75"
        style={{
          background:
            'radial-gradient(circle, var(--aurora-cyan) 0%, transparent 70%)',
        }}
      />
      <div
        className="ambient-aurora-indigo absolute -bottom-36 left-[18%] h-[500px] w-[620px] rounded-full opacity-75"
        style={{
          background:
            'radial-gradient(circle, var(--aurora-indigo) 0%, transparent 72%)',
        }}
      />

      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
