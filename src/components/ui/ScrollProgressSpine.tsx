import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

const WAYPOINTS = [
  { id: 'home', code: '01' },
  { id: 'architecture', code: '02' },
  { id: 'projects', code: '03' },
  { id: 'career', code: '04' },
  { id: 'life', code: '05' },
  { id: 'contact', code: '06' },
] as const;

export function ScrollProgressSpine() {
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      setPercent(Math.min(100, Math.max(0, Math.round(latest * 100))));
    });
  }, [scrollYProgress]);

  return (
    <>
      {/* Continuous Top Kinetic Progress Rail */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-[70] h-[3px] origin-left"
        style={{
          scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress,
          background:
            'linear-gradient(90deg, var(--accent-primary) 0%, var(--accent-secondary) 55%, var(--accent-tertiary) 100%)',
        }}
      />

      {/* Desktop Right-Edge Architectural Scroll Spine */}
      <aside
        aria-hidden="true"
        className="pointer-events-none fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-center gap-2.5 xl:flex"
      >
        <div className="glass-dock pointer-events-auto flex flex-col items-center gap-2.5 rounded-full px-2 py-3 shadow-sm">
          {WAYPOINTS.map((wp, index) => {
            const threshold = (index / (WAYPOINTS.length - 1)) * 100;
            const reached = percent >= threshold - 8;
            return (
              <a
                key={wp.id}
                href={`#${wp.id}`}
                tabIndex={-1}
                className="group relative flex h-4 w-4 items-center justify-center"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    reached
                      ? 'h-2.5 w-2.5 bg-[var(--accent-primary)] shadow-[0_0_10px_var(--accent-primary)]'
                      : 'h-1.5 w-1.5 bg-[var(--fg-muted)]/45 group-hover:bg-[var(--fg-primary)]'
                  }`}
                />
              </a>
            );
          })}
          <span className="font-mono mt-1 border-t border-[var(--border-hairline)] pt-1.5 text-[10px] font-semibold text-[var(--accent-primary)]">
            {String(percent).padStart(2, '0')}%
          </span>
        </div>
      </aside>
    </>
  );
}
