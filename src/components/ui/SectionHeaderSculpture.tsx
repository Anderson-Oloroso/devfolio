import { useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';

interface SectionHeaderSculptureProps {
  variant: 'tesseract' | 'gyroscope' | 'lotus' | 'nexus';
}

export function SectionHeaderSculpture({ variant }: SectionHeaderSculptureProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { lang } = useLanguage();
  const reduced = Boolean(useReducedMotion());
  const [hovered, setHovered] = useState(false);
  const [toggledDisassembled, setToggledDisassembled] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 95%', 'end 15%'],
  });

  // 1 = exploded apart at edges of viewport, 0 = locked/assembled in the center of viewport
  const rawSpread = useTransform(
    scrollYProgress,
    [0, 0.36, 0.55, 0.95],
    [1, 0, 0, 0.85],
  );
  const smoothSpread = useSpring(rawSpread, {
    stiffness: 180,
    damping: 24,
  });

  // Derived motion transforms for pieces assembling/disassembling with scroll
  const leftOut = useTransform(smoothSpread, (v) => (reduced ? 0 : -v * 34));
  const rightOut = useTransform(smoothSpread, (v) => (reduced ? 0 : v * 34));
  const topOut = useTransform(smoothSpread, (v) => (reduced ? 0 : -v * 26));
  const bottomOut = useTransform(smoothSpread, (v) => (reduced ? 0 : v * 26));
  const spinDeg = useTransform(smoothSpread, (v) => (reduced ? 0 : v * 48));
  const inverseSpin = useTransform(smoothSpread, (v) => (reduced ? 0 : -v * 42));
  const coreScale = useTransform(smoothSpread, (v) => (reduced ? 1 : 1.25 - v * 0.4));

  // Lotus scroll-driven petal folding angles
  const petalOuterLeft = useTransform(smoothSpread, (v) =>
    reduced ? -44 : -44 - v * 34,
  );
  const petalInnerLeft = useTransform(smoothSpread, (v) =>
    reduced ? -22 : -22 - v * 18,
  );
  const petalInnerRight = useTransform(smoothSpread, (v) =>
    reduced ? 22 : 22 + v * 18,
  );
  const petalOuterRight = useTransform(smoothSpread, (v) =>
    reduced ? 44 : 44 + v * 34,
  );

  const manualBreak = hovered || toggledDisassembled;

  const badgeLabel =
    variant === 'tesseract'
      ? lang === 'en'
        ? 'MODULAR CORE · SCROLL ASSEMBLY'
        : 'NÚCLEO MODULAR · ENSAMBLE AL SCROLL'
      : variant === 'gyroscope'
        ? lang === 'en'
          ? 'CHRONO GYRO · LIVE RHYTHM'
          : 'GIROSCOPIO · RITMO OPERATIVO'
        : variant === 'lotus'
          ? lang === 'en'
            ? 'WARM BALANCE · HUMAN PRISM'
            : 'EQUILIBRIO CÁLIDO · PRISMA HUMANO'
          : lang === 'en'
            ? 'DIRECT UPLINK · SYNC'
            : 'ENLACE DIRECTO · SYNC';

  const lotusPetalConfigs = [
    { idx: -2, scrollAngle: petalOuterLeft, color: '#10b981' },
    { idx: -1, scrollAngle: petalInnerLeft, color: '#fb7185' },
    { idx: 0, scrollAngle: undefined, color: '#f59e0b' },
    { idx: 1, scrollAngle: petalInnerRight, color: '#fb7185' },
    { idx: 2, scrollAngle: petalOuterRight, color: '#10b981' },
  ] as const;

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => {
        if (!reduced) setHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
      onClick={() => setToggledDisassembled((prev) => !prev)}
      role="presentation"
      className="group relative flex h-44 w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 p-4 backdrop-blur-md transition-colors hover:border-[var(--accent-tertiary)]/60 sm:h-48"
    >
      {/* Warm Amber + Jade Interior Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background:
            'radial-gradient(circle at 55% 48%, rgba(245, 158, 11, 0.17), rgba(16, 185, 129, 0.12) 48%, transparent 76%)',
        }}
      />

      {/* Top Subtle Studio Caption */}
      <div className="pointer-events-none absolute top-3 right-4 left-4 flex items-center justify-between text-[10px]">
        <span className="font-mono font-semibold text-[var(--accent-tertiary)]">
          {badgeLabel}
        </span>
        <span className="font-mono text-[var(--fg-muted)]">
          {manualBreak
            ? lang === 'en'
              ? 'EXPLODED'
              : 'DESARMADO'
            : lang === 'en'
              ? 'CLICK / HOVER'
              : 'CLIC / CURSOR'}
        </span>
      </div>

      {/* Variant 1: Architecture Isometric Tesseract Cube that Assembles on Scroll */}
      {variant === 'tesseract' && (
        <svg
          viewBox="-110 -70 220 140"
          className="relative z-10 mt-3 h-36 w-full max-w-[260px]"
          aria-hidden="true"
        >
          {/* Warm Orbit Ring */}
          <motion.ellipse
            cx="0"
            cy="4"
            rx="78"
            ry="32"
            fill="none"
            stroke="#f59e0b"
            strokeOpacity="0.45"
            strokeWidth="1.2"
            strokeDasharray="5 5"
            style={{ rotate: spinDeg }}
          />

          {/* Top Diamond Lid lifts on scroll-entry / hover */}
          <motion.g
            style={manualBreak ? undefined : { y: topOut }}
            animate={manualBreak ? { y: -26, scale: 1.08 } : undefined}
            transition={{ type: 'spring', stiffness: 240, damping: 20 }}
          >
            <polygon
              points="0,-38 42,-16 0,6 -42,-16"
              fill="rgba(245, 158, 11, 0.22)"
              stroke="#f59e0b"
              strokeWidth="1.8"
            />
          </motion.g>

          {/* Left Isometric Wall */}
          <motion.g
            style={manualBreak ? undefined : { x: leftOut, y: bottomOut }}
            animate={manualBreak ? { x: -28, y: 14, rotate: -6 } : undefined}
            transition={{ type: 'spring', stiffness: 240, damping: 20 }}
          >
            <polygon
              points="-42,-16 0,6 0,46 -42,24"
              fill="rgba(16, 185, 129, 0.18)"
              stroke="#10b981"
              strokeWidth="1.8"
            />
          </motion.g>

          {/* Right Isometric Wall */}
          <motion.g
            style={manualBreak ? undefined : { x: rightOut, y: bottomOut }}
            animate={manualBreak ? { x: 28, y: 14, rotate: 6 } : undefined}
            transition={{ type: 'spring', stiffness: 240, damping: 20 }}
          >
            <polygon
              points="42,-16 0,6 0,46 42,24"
              fill="rgba(56, 189, 248, 0.18)"
              stroke="#38bdf8"
              strokeWidth="1.8"
            />
          </motion.g>

          {/* Inner Glowing Warm Core */}
          <motion.g
            style={manualBreak ? undefined : { scale: coreScale }}
            animate={manualBreak ? { scale: 1.45 } : undefined}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          >
            <circle
              cx="0"
              cy="6"
              r="10"
              fill="rgba(245, 158, 11, 0.30)"
              stroke="#fbbf24"
              strokeWidth="2"
            />
            <circle cx="0" cy="6" r="3.8" fill="#10b981" />
          </motion.g>
        </svg>
      )}

      {/* Variant 2: Career Chronograph Gyroscope that Locks Rings on Scroll */}
      {variant === 'gyroscope' && (
        <svg
          viewBox="-110 -70 220 140"
          className="relative z-10 mt-3 h-36 w-full max-w-[260px]"
          aria-hidden="true"
        >
          {/* Left & Right Split Amber/Jade Arcs */}
          <motion.path
            d="M -14 -46 A 48 48 0 0 0 -14 46"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2.4"
            strokeLinecap="round"
            style={manualBreak ? undefined : { x: leftOut, rotate: spinDeg }}
            animate={manualBreak ? { x: -26, rotate: -18 } : undefined}
          />
          <motion.path
            d="M 14 -46 A 48 48 0 0 1 14 46"
            fill="none"
            stroke="#10b981"
            strokeWidth="2.4"
            strokeLinecap="round"
            style={manualBreak ? undefined : { x: rightOut, rotate: inverseSpin }}
            animate={manualBreak ? { x: 26, rotate: 18 } : undefined}
          />

          {/* Inner Dashed Precision Gear */}
          <motion.circle
            cx="0"
            cy="0"
            r="30"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1.6"
            strokeDasharray="6 5"
            style={{ rotate: inverseSpin }}
            animate={manualBreak ? { scale: 1.22 } : { scale: 1 }}
          />

          {/* Compass / Chronograph Diamond Needle */}
          <motion.g
            style={manualBreak ? undefined : { y: topOut, scale: coreScale }}
            animate={manualBreak ? { scale: 1.32, rotate: 45 } : { rotate: 0 }}
            transition={{ type: 'spring', stiffness: 240, damping: 20 }}
          >
            <polygon
              points="0,-20 9,0 0,20 -9,0"
              fill="rgba(245, 158, 11, 0.28)"
              stroke="#fbbf24"
              strokeWidth="1.8"
            />
            <circle cx="0" cy="0" r="4" fill="#10b981" />
          </motion.g>
        </svg>
      )}

      {/* Variant 3: Warm Human Lotus & Sun Mandala for Life Section */}
      {variant === 'lotus' && (
        <svg
          viewBox="-110 -70 220 140"
          className="relative z-10 mt-3 h-36 w-full max-w-[260px]"
          aria-hidden="true"
        >
          {/* Warm Sun Halo */}
          <motion.circle
            cx="0"
            cy="6"
            r="44"
            fill="rgba(245, 158, 11, 0.10)"
            stroke="#f59e0b"
            strokeOpacity="0.45"
            strokeWidth="1.3"
            strokeDasharray="4 4"
            style={manualBreak ? undefined : { rotate: spinDeg }}
            animate={manualBreak ? { scale: 1.24 } : { scale: 1 }}
          />

          {lotusPetalConfigs.map(({ idx, scrollAngle, color }) => {
            const explodedAngle = idx * 38;
            return (
              <motion.g
                key={idx}
                style={
                  manualBreak
                    ? { transformOrigin: '0px 30px' }
                    : {
                        transformOrigin: '0px 30px',
                        rotate: scrollAngle ?? 0,
                        y: idx === 0 ? topOut : undefined,
                      }
                }
                animate={
                  manualBreak
                    ? {
                        rotate: explodedAngle,
                        y: -Math.abs(idx) * 5 - 6,
                        scale: idx === 0 ? 1.2 : 1,
                      }
                    : undefined
                }
                transition={{ type: 'spring', stiffness: 230, damping: 19 }}
              >
                <polygon
                  points="0,-28 13,4 0,30 -13,4"
                  fill="rgba(245, 158, 11, 0.16)"
                  stroke={color}
                  strokeWidth="1.7"
                />
              </motion.g>
            );
          })}
          <circle cx="0" cy="28" r="4.5" fill="#fbbf24" />
        </svg>
      )}

      {/* Variant 4: Nexus Signal Prism */}
      {variant === 'nexus' && (
        <svg
          viewBox="-110 -70 220 140"
          className="relative z-10 mt-3 h-36 w-full max-w-[260px]"
          aria-hidden="true"
        >
          <motion.ellipse
            cx="0"
            cy="0"
            rx="68"
            ry="24"
            fill="none"
            stroke="#f59e0b"
            strokeOpacity="0.38"
            strokeWidth="1.2"
            strokeDasharray="4 5"
            style={{ rotate: spinDeg }}
          />
          <motion.polygon
            points="-56,0 -24,-26 -24,26"
            fill="rgba(245, 158, 11, 0.22)"
            stroke="#f59e0b"
            strokeWidth="1.7"
            style={manualBreak ? undefined : { x: leftOut }}
            animate={manualBreak ? { x: -24 } : undefined}
          />
          <motion.polygon
            points="56,0 24,-26 24,26"
            fill="rgba(16, 185, 129, 0.22)"
            stroke="#10b981"
            strokeWidth="1.7"
            style={manualBreak ? undefined : { x: rightOut }}
            animate={manualBreak ? { x: 24 } : undefined}
          />
          <motion.circle
            cx="0"
            cy="0"
            r="16"
            fill="rgba(56, 189, 248, 0.18)"
            stroke="#38bdf8"
            strokeWidth="1.8"
            style={manualBreak ? undefined : { scale: coreScale }}
            animate={manualBreak ? { scale: 1.35 } : undefined}
          />
          <circle cx="0" cy="0" r="4" fill="#fbbf24" />
        </svg>
      )}
    </div>
  );
}
