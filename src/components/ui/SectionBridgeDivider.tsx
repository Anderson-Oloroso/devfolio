import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

interface SectionBridgeDividerProps {
  accent?: 'neo' | 'cyan' | 'indigo';
}

export function SectionBridgeDivider({
  accent = 'neo',
}: SectionBridgeDividerProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 92%', 'end 20%'],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 26,
  });

  const leftBracketX = useTransform(progress, [0, 0.5, 1], [-46, 0, -18]);
  const rightBracketX = useTransform(progress, [0, 0.5, 1], [46, 0, 18]);
  const diamondScale = useTransform(progress, [0, 0.5, 1], [0.45, 1.18, 0.85]);
  const diamondRotate = useTransform(progress, [0, 0.5, 1], [-45, 45, 90]);
  const beamScale = useTransform(progress, [0, 0.5, 1], [0.25, 1, 0.7]);

  const color =
    accent === 'neo'
      ? '#00e599'
      : accent === 'cyan'
        ? '#22d3ee'
        : '#818cf8';

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative z-10 mx-auto flex max-w-5xl items-center justify-center px-6 py-2"
    >
      <motion.div
        style={reduced ? undefined : { scaleX: beamScale }}
        className="h-[1px] flex-1 origin-right bg-gradient-to-r from-transparent via-[var(--border-strong)] to-[var(--accent-secondary)]/60"
      />

      <div className="relative mx-4 flex h-10 w-28 items-center justify-center">
        <motion.span
          style={reduced ? undefined : { x: leftBracketX }}
          className="font-mono text-sm font-bold text-[var(--fg-muted)]"
        >
          &#91;
        </motion.span>

        <motion.div
          style={
            reduced
              ? undefined
              : {
                  scale: diamondScale,
                  rotate: diamondRotate,
                  borderColor: color,
                }
          }
          className="mx-3 h-3.5 w-3.5 rounded-[3px] border-2 bg-[var(--bg-surface)] shadow-[0_0_12px_rgba(0,229,153,0.35)]"
        />

        <motion.span
          style={reduced ? undefined : { x: rightBracketX }}
          className="font-mono text-sm font-bold text-[var(--fg-muted)]"
        >
          &#93;
        </motion.span>
      </div>

      <motion.div
        style={reduced ? undefined : { scaleX: beamScale }}
        className="h-[1px] flex-1 origin-left bg-gradient-to-l from-transparent via-[var(--border-strong)] to-[var(--accent-primary)]/60"
      />
    </div>
  );
}
