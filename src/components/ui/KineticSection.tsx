import { useRef, type ReactNode } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

interface KineticSectionProps {
  id: string;
  children: ReactNode;
  className?: string;
}

export function KineticSection({
  id,
  children,
  className = '',
}: KineticSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduced = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const rawScale = useTransform(
    scrollYProgress,
    [0, 0.22, 0.5, 0.78, 1],
    [0.92, 0.99, 1, 0.99, 0.93],
  );
  const rawOpacity = useTransform(
    scrollYProgress,
    [0, 0.14, 0.86, 1],
    [0.65, 1, 1, 0.72],
  );

  const smoothScale = useSpring(rawScale, {
    stiffness: 210,
    damping: 30,
    mass: 0.6,
  });

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`border-t border-[var(--border-hairline)] px-4 py-20 sm:px-6 sm:py-28 ${className}`}
    >
      <motion.div
        style={
          reduced
            ? undefined
            : {
                scale: smoothScale,
                opacity: rawOpacity,
                transformOrigin: 'center center',
              }
        }
        className="mx-auto max-w-7xl"
      >
        {children}
      </motion.div>
    </section>
  );
}
