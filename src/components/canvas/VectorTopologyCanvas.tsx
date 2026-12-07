import { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

interface TopologyNode {
  id: string;
  label: string;
  nx: number;
  ny: number;
  vx: number;
  vy: number;
  tier: 'ingress' | 'service' | 'data';
}

const BASE_NODES: Omit<TopologyNode, 'vx' | 'vy'>[] = [
  { id: 'routes', label: 'Routes · Guard', nx: 0.14, ny: 0.24, tier: 'ingress' },
  { id: 'jwt', label: 'JWT · WebAuthn', nx: 0.18, ny: 0.68, tier: 'ingress' },
  { id: 'ctrl', label: 'Express 5 OOP', nx: 0.44, ny: 0.34, tier: 'service' },
  { id: 'n8n', label: 'n8n · Gemini RAG', nx: 0.48, ny: 0.74, tier: 'service' },
  { id: 'pg', label: 'PostgreSQL 17', nx: 0.78, ny: 0.22, tier: 'data' },
  { id: 'mysql', label: 'MySQL 8 InnoDB', nx: 0.84, ny: 0.52, tier: 'data' },
  { id: 'qdrant', label: 'Qdrant 3072d', nx: 0.76, ny: 0.82, tier: 'data' },
];

const EDGES: [number, number][] = [
  [0, 2],
  [1, 2],
  [0, 1],
  [2, 3],
  [2, 4],
  [2, 5],
  [3, 6],
  [2, 6],
];

export function VectorTopologyCanvas({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;

    const pointer = { x: -9999, y: -9999, active: false };
    const nodes: TopologyNode[] = BASE_NODES.map((n, index) => ({
      ...n,
      vx: Math.cos(index * 1.3) * 0.00018,
      vy: Math.sin(index * 1.7) * 0.00018,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(rect.width, 280);
      height = Math.max(rect.height, 240);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.x <= rect.width && pointer.y >= 0 && pointer.y <= rect.height;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    canvas.addEventListener('pointerleave', onPointerLeave, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    observer.observe(canvas);

    const palette =
      theme === 'dark'
        ? {
            edge: 'rgba(148, 163, 184, 0.20)',
            edgeActive: 'rgba(16, 185, 129, 0.52)',
            packet: '#10b981',
            nodeBg: '#0d121c',
            nodeRingIngress: '#38bdf8',
            nodeRingService: '#10b981',
            nodeRingData: '#f59e0b',
            label: 'rgba(226, 232, 240, 0.82)',
          }
        : {
            edge: 'rgba(15, 23, 42, 0.14)',
            edgeActive: 'rgba(5, 150, 105, 0.48)',
            packet: '#059669',
            nodeBg: '#ffffff',
            nodeRingIngress: '#0284c7',
            nodeRingService: '#059669',
            nodeRingData: '#d97706',
            label: 'rgba(15, 23, 42, 0.80)',
          };

    const drawFrame = (timestamp: number) => {
      if (!isVisible && !reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      if (!reducedMotion) {
        for (let i = 0; i < nodes.length; i += 1) {
          const base = BASE_NODES[i];
          const node = nodes[i];
          node.nx += node.vx;
          node.ny += node.vy;
          if (Math.abs(node.nx - base.nx) > 0.035) node.vx *= -1;
          if (Math.abs(node.ny - base.ny) > 0.035) node.vy *= -1;
        }
      }

      const coords = nodes.map((n) => {
        let x = n.nx * width;
        let y = n.ny * height;
        if (pointer.active && !reducedMotion) {
          const dx = pointer.x - x;
          const dy = pointer.y - y;
          const dist = Math.hypot(dx, dy);
          if (dist < 180 && dist > 1) {
            const pull = (1 - dist / 180) * 14;
            x += (dx / dist) * pull;
            y += (dy / dist) * pull;
          }
        }
        return { x, y, node: n };
      });

      // Draw structural edges & traveling packets
      EDGES.forEach(([aIdx, bIdx], edgeIndex) => {
        const a = coords[aIdx];
        const b = coords[bIdx];
        const midX = (a.x + b.x) * 0.5;
        const midY = (a.y + b.y) * 0.5;
        const nearPointer =
          pointer.active && Math.hypot(pointer.x - midX, pointer.y - midY) < 150;

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = nearPointer ? palette.edgeActive : palette.edge;
        ctx.lineWidth = nearPointer ? 1.6 : 1.1;
        ctx.stroke();

        if (!reducedMotion) {
          const progress = ((timestamp * 0.00032 + edgeIndex * 0.19) % 1 + 1) % 1;
          const px = a.x + (b.x - a.x) * progress;
          const py = a.y + (b.y - a.y) * progress;
          ctx.beginPath();
          ctx.arc(px, py, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = palette.packet;
          ctx.fill();
        }
      });

      // Draw nodes and crisp monospace callouts
      ctx.font = '500 11px "JetBrains Mono", monospace';
      ctx.textBaseline = 'middle';

      coords.forEach(({ x, y, node }) => {
        const ringColor =
          node.tier === 'ingress'
            ? palette.nodeRingIngress
            : node.tier === 'service'
              ? palette.nodeRingService
              : palette.nodeRingData;

        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fillStyle = palette.nodeBg;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = ringColor;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = ringColor;
        ctx.fill();

        if (width >= 420) {
          const labelX = x > width * 0.66 ? x - 12 : x + 12;
          ctx.textAlign = x > width * 0.66 ? 'right' : 'left';
          ctx.fillStyle = palette.label;
          ctx.fillText(node.label, labelX, y);
        }
      });

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      observer.disconnect();
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-auto block h-full w-full ${className}`}
    />
  );
}
