import { motion, useReducedMotion } from 'motion/react';

interface BrandLogoProps {
  variant?: 'mark' | 'lockup';
  size?: number;
  animated?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = 'mark',
  size = 36,
  animated = true,
  className = '',
}: BrandLogoProps) {
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = animated && !prefersReducedMotion;

  const drawTransition = (delay: number) => ({
    pathLength: {
      delay,
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1] as const,
    },
    opacity: {
      delay,
      duration: 0.25,
    },
  });

  if (variant === 'lockup') {
    const height = size;
    const width = Math.round((424 / 64) * size);
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 424 64"
        width={width}
        height={height}
        fill="none"
        role="img"
        aria-label="Anderson-Oloroso — DevFolio Brand Lockup"
        className={className}
      >
        <g id="lockup-mark">
          <g stroke="currentColor" strokeWidth="5" strokeLinecap="butt" strokeLinejoin="miter">
            <motion.path
              d="M 27 8 L 18 8 L 6 20 L 6 44 L 18 56 L 27 56"
              initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={drawTransition(0.05)}
            />
          </g>
          <g stroke="currentColor" strokeWidth="5" strokeLinecap="butt" strokeLinejoin="miter">
            <motion.path
              d="M 6 32 L 18 32"
              initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={drawTransition(0.2)}
            />
            <motion.path
              d="M 18 42 L 18 32 L 28 22 L 36 22 L 46 32 L 46 42"
              initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={drawTransition(0.25)}
            />
            <motion.path
              d="M 46 32 L 58 32"
              initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={drawTransition(0.2)}
            />
          </g>
          <g
            stroke="var(--accent-primary, #10B981)"
            strokeWidth="4.5"
            strokeLinecap="butt"
            strokeLinejoin="round"
          >
            <motion.path
              d="M 32 33 A 5.5 5.5 0 0 1 32 44 A 5.5 5.5 0 0 1 32 33 Z"
              initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={drawTransition(0.42)}
            />
          </g>
          <g stroke="currentColor" strokeWidth="5" strokeLinecap="butt" strokeLinejoin="miter">
            <motion.path
              d="M 37 8 L 46 8 L 58 20 L 58 44 L 46 56 L 37 56"
              initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={drawTransition(0.12)}
            />
          </g>
        </g>

        <line
          x1="74"
          y1="14"
          x2="74"
          y2="50"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeOpacity="0.24"
        />

        <g stroke="currentColor" strokeWidth="3.25" strokeLinecap="butt" strokeLinejoin="miter">
          <path d="M 90 42 L 90 27 L 95 22 L 99 22 L 104 27 L 104 42 M 90 35 L 104 35" />
          <path d="M 111 42 L 111 22 M 111.4 23.1 L 124.6 40.9 M 125 42 L 125 22" />
          <path d="M 132 22 L 141 22 L 146 27 L 146 37 L 141 42 L 132 42 Z" />
          <path d="M 165 22 L 153 22 L 153 42 L 165 42 M 153 32 L 163 32" />
          <path d="M 172 42 L 172 22 L 182 22 L 186 26 L 186 29 L 182 33 L 172 33 M 180 33 L 186 42" />
          <path d="M 207 26 L 203 22 L 197 22 L 193 26 L 193 29 L 196 32 L 204 32 L 207 35 L 207 38 L 203 42 L 197 42 L 193 38" />
          <path d="M 218 22 L 224 22 L 228 26 L 228 38 L 224 42 L 218 42 L 214 38 L 214 26 Z" />
          <path d="M 235 42 L 235 22 M 235.4 23.1 L 248.6 40.9 M 249 42 L 249 22" />
          <path d="M 257 32 L 267 32" stroke="var(--accent-primary, #10B981)" strokeWidth="3.5" />
          <path d="M 279 22 L 285 22 L 289 26 L 289 38 L 285 42 L 279 42 L 275 38 L 275 26 Z" />
          <path d="M 296 22 L 296 42 L 308 42" />
          <path d="M 319 22 L 325 22 L 329 26 L 329 38 L 325 42 L 319 42 L 315 38 L 315 26 Z" />
          <path d="M 336 42 L 336 22 L 346 22 L 350 26 L 350 29 L 346 33 L 336 33 M 344 33 L 350 42" />
          <path d="M 361 22 L 367 22 L 371 26 L 371 38 L 367 42 L 361 42 L 357 38 L 357 26 Z" />
          <path d="M 392 26 L 388 22 L 382 22 L 378 26 L 378 29 L 381 32 L 389 32 L 392 35 L 392 38 L 388 42 L 382 42 L 378 38" />
          <path d="M 403 22 L 409 22 L 413 26 L 413 38 L 409 42 L 403 42 L 399 38 L 399 26 Z" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      role="img"
      aria-label="Anderson-Oloroso — Aegis Nexus Monogram"
      className={className}
    >
      <g stroke="currentColor" strokeWidth="5" strokeLinecap="butt" strokeLinejoin="miter">
        <motion.path
          d="M 27 8 L 18 8 L 6 20 L 6 44 L 18 56 L 27 56"
          initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={drawTransition(0.05)}
        />
      </g>
      <g stroke="currentColor" strokeWidth="5" strokeLinecap="butt" strokeLinejoin="miter">
        <motion.path
          d="M 6 32 L 18 32"
          initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={drawTransition(0.18)}
        />
        <motion.path
          d="M 18 42 L 18 32 L 28 22 L 36 22 L 46 32 L 46 42"
          initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={drawTransition(0.24)}
        />
        <motion.path
          d="M 46 32 L 58 32"
          initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={drawTransition(0.18)}
        />
      </g>
      <g
        stroke="var(--accent-primary, #10B981)"
        strokeWidth="4.5"
        strokeLinecap="butt"
        strokeLinejoin="round"
      >
        <motion.path
          d="M 32 33 A 5.5 5.5 0 0 1 32 44 A 5.5 5.5 0 0 1 32 33 Z"
          initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={drawTransition(0.38)}
        />
      </g>
      <g stroke="currentColor" strokeWidth="5" strokeLinecap="butt" strokeLinejoin="miter">
        <motion.path
          d="M 37 8 L 46 8 L 58 20 L 58 44 L 46 56 L 37 56"
          initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={drawTransition(0.1)}
        />
      </g>
    </svg>
  );
}
