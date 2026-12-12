import { useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function SpotlightCard({
  children,
  className = '',
  delay = 0,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        delay,
        duration: 0.55,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`surface-card relative overflow-hidden ${className}`}
    >
      {coords.active && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(380px circle at ${coords.x}px ${coords.y}px, var(--accent-primary-soft), transparent 72%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
