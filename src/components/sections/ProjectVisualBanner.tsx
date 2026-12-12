import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Boxes, Minimize2 } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import { useLanguage } from '../../context/LanguageContext';

interface ProjectVisualBannerProps {
  project: ProjectItem;
  size?: 'card' | 'modal';
  forceExploded?: boolean;
}

function resolveDomainPalette(project: ProjectItem) {
  if (project.categories.includes('security')) {
    return {
      primary: '#10b981',
      secondary: '#f59e0b',
      glow: 'rgba(16, 185, 129, 0.28)',
      glyph: 'shield' as const,
    };
  }
  if (project.categories.includes('ai_rag')) {
    return {
      primary: '#38bdf8',
      secondary: '#10b981',
      glow: 'rgba(56, 189, 248, 0.28)',
      glyph: 'vector' as const,
    };
  }
  if (project.categories.includes('databases') && !project.categories.includes('fullstack')) {
    return {
      primary: '#14b8a6',
      secondary: '#38bdf8',
      glow: 'rgba(20, 184, 166, 0.28)',
      glyph: 'cylinder' as const,
    };
  }
  return {
    primary: '#10b981',
    secondary: '#38bdf8',
    glow: 'rgba(16, 185, 129, 0.26)',
    glyph: 'cube' as const,
  };
}

// Unified 30-degree isometric quadrant offsets when docked vs disassembled (exploded)
const QUADRANT_VECTORS = [
  { dockX: -22, dockY: -11, expX: -66, expY: -30, labelX: -76, labelY: -44 },
  { dockX: 22, dockY: -11, expX: 66, expY: -30, labelX: 76, labelY: -44 },
  { dockX: -22, dockY: 11, expX: -66, expY: 30, labelX: -76, labelY: 50 },
  { dockX: 22, dockY: 11, expX: 66, expY: 30, labelX: 76, labelY: 50 },
] as const;

export function ProjectVisualBanner({
  project,
  size = 'card',
  forceExploded = false,
}: ProjectVisualBannerProps) {
  const { lang, pick } = useLanguage();
  const reduced = Boolean(useReducedMotion());
  const [manualExploded, setManualExploded] = useState<boolean>(size === 'modal');
  const [hoverExploded, setHoverExploded] = useState<boolean>(false);

  const isExploded = size === 'modal' ? manualExploded : forceExploded || hoverExploded;
  const palette = resolveDomainPalette(project);
  const heightClass = size === 'modal' ? 'h-56 sm:h-64' : 'h-48';

  const spring = {
    type: 'spring' as const,
    stiffness: 250,
    damping: 22,
  };

  return (
    <div
      onMouseEnter={() => {
        if (size === 'card' && !reduced) setHoverExploded(true);
      }}
      onMouseLeave={() => {
        if (size === 'card') setHoverExploded(false);
      }}
      className={`relative ${heightClass} w-full overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[#070c16] text-slate-100 select-none`}
    >
      {/* Unified Perspective Isometric Blueprint Floor Grid */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 180"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
      >
        <defs>
          <pattern
            id={`iso-grid-${project.id}-${size}`}
            width="32"
            height="18.5"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 16 0 L 32 9.25 L 16 18.5 L 0 9.25 Z"
              fill="none"
              stroke="rgba(148, 163, 184, 0.22)"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>
        <rect width="360" height="180" fill={`url(#iso-grid-${project.id}-${size})`} />
      </svg>

      {/* Unified Radial Core Illumination (scales up when disassembled) */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: isExploded ? 1.35 : 0.9,
          opacity: isExploded ? 0.95 : 0.55,
        }}
        transition={spring}
        className="pointer-events-none absolute top-1/2 left-1/2 h-40 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
        style={{
          background: `radial-gradient(circle, ${palette.glow}, transparent 72%)`,
        }}
      />

      {/* Top Unified Telemetry Header */}
      <div className="relative z-10 flex items-center justify-between px-3.5 pt-3">
        <span className="font-mono inline-flex items-center gap-1.5 rounded-md border border-slate-700/70 bg-slate-900/80 px-2 py-0.5 text-[10px] font-medium text-slate-300 backdrop-blur-xs">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: palette.primary }}
          />
          {project.repoName}
        </span>

        {size === 'modal' ? (
          <button
            type="button"
            onClick={() => setManualExploded((prev) => !prev)}
            className="font-mono inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
          >
            {isExploded ? (
              <>
                <Minimize2 className="h-3 w-3" aria-hidden="true" />
                <span>{lang === 'en' ? 'Assemble Modules' : 'Armar Módulos'}</span>
              </>
            ) : (
              <>
                <Boxes className="h-3 w-3" aria-hidden="true" />
                <span>{lang === 'en' ? 'Explode Modules' : 'Desarmar Módulos'}</span>
              </>
            )}
          </button>
        ) : (
          <span
            className="font-mono rounded-md border border-slate-700/60 bg-slate-900/75 px-2 py-0.5 text-[9.5px] font-semibold uppercase"
            style={{ color: isExploded ? palette.primary : '#94a3b8' }}
          >
            {isExploded
              ? lang === 'en'
                ? 'EXPLODED · 4X'
                : 'DESARMADO · 4X'
              : lang === 'en'
                ? 'ASSEMBLED'
                : 'ENSAMBLADO'}
          </span>
        )}
      </div>

      {/* Unified Isometric 4-Module Exploding & Scaling Hardware Stage */}
      <div aria-hidden="true" className="relative z-10 flex h-[calc(100%-28px)] w-full items-center justify-center">
        <svg viewBox="-175 -78 350 156" className="h-full w-full max-w-[360px]">
          {/* Outer Isometric Perimeter Ring (expands on explode, contracts on dock) */}
          <motion.polygon
            points="0,-54 104,0 0,54 -104,0"
            fill="none"
            stroke={palette.secondary}
            strokeWidth="1"
            strokeDasharray="4 4"
            animate={{
              scale: isExploded ? 1.24 : 0.68,
              opacity: isExploded ? 0.55 : 0.22,
            }}
            transition={spring}
            style={{ transformOrigin: '0px 0px' }}
          />

          {/* Energy Conduits & Photon Packets shooting from Core to the 4 Exploded Modules */}
          {QUADRANT_VECTORS.map((vec, idx) => (
            <g key={`conduit-${idx}`}>
              <motion.line
                x1={0}
                y1={0}
                animate={{
                  x2: isExploded ? vec.expX : vec.dockX,
                  y2: isExploded ? vec.expY : vec.dockY,
                  opacity: isExploded ? 0.78 : 0.18,
                }}
                transition={spring}
                stroke={idx % 2 === 0 ? palette.primary : palette.secondary}
                strokeWidth="1.4"
                strokeDasharray="3 3"
              />
              {!reduced && isExploded && (
                <motion.circle
                  r="2.4"
                  fill={palette.primary}
                  initial={{ cx: 0, cy: 0, opacity: 0 }}
                  animate={{
                    cx: [0, vec.expX],
                    cy: [0, vec.expY],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    delay: idx * 0.22,
                    repeat: Infinity,
                    ease: 'easeOut',
                  }}
                />
              )}
            </g>
          ))}

          {/* 4 Unified Isometric 3D Architectural Blocks (Assemble <-> Disassemble + Scale) */}
          {project.topologyNodes.map((node, idx) => {
            const vec = QUADRANT_VECTORS[idx];
            const blockAccent = idx % 2 === 0 ? palette.primary : palette.secondary;

            return (
              <motion.g
                key={idx}
                animate={{
                  x: isExploded ? vec.expX : vec.dockX,
                  y: isExploded ? vec.expY : vec.dockY,
                  scale: isExploded ? 0.92 : 1.02,
                }}
                transition={{
                  ...spring,
                  delay: idx * 0.025,
                }}
                style={{ transformOrigin: '0px 0px' }}
              >
                {/* Isometric 3D Block: Top Face + Left Extrusion + Right Extrusion */}
                <polygon
                  points="0,-13 24,0 0,13 -24,0"
                  fill="#0f172a"
                  stroke={blockAccent}
                  strokeWidth="1.4"
                />
                <polygon
                  points="-24,0 0,13 0,22 -24,9"
                  fill="#090f1d"
                  stroke={blockAccent}
                  strokeOpacity="0.65"
                  strokeWidth="1"
                />
                <polygon
                  points="24,0 0,13 0,22 24,9"
                  fill="#131e33"
                  stroke={blockAccent}
                  strokeOpacity="0.8"
                  strokeWidth="1"
                />
                {/* Module Pin Node */}
                <circle cx="0" cy="0" r="2.6" fill={blockAccent} />

                {/* Node Label Tag (scales in smoothly when modules disassemble!) */}
                <motion.g
                  animate={{
                    opacity: isExploded ? 1 : 0,
                    scale: isExploded ? 1 : 0.65,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <rect
                    x="-42"
                    y={idx < 2 ? -30 : 25}
                    width="84"
                    height="14"
                    rx="4"
                    fill="rgba(8, 13, 24, 0.92)"
                    stroke={blockAccent}
                    strokeOpacity="0.55"
                    strokeWidth="0.8"
                  />
                  <text
                    x="0"
                    y={idx < 2 ? -20.5 : 34.5}
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="6.4"
                    fontFamily="JetBrains Mono"
                  >
                    {pick(node).slice(0, 15)}
                  </text>
                </motion.g>
              </motion.g>
            );
          })}

          {/* Central Domain Reactor Core (Grows Large when Disassembled, Shrinks inside Monolith when Assembled) */}
          <motion.g
            animate={{
              scale: isExploded ? 1.38 : 0.68,
              y: isExploded ? -2 : -5,
            }}
            transition={spring}
            style={{ transformOrigin: '0px 0px' }}
          >
            {palette.glyph === 'shield' && (
              <g>
                <polygon
                  points="0,-16 14,-9 14,5 0,16 -14,5 -14,-9"
                  fill="rgba(16, 185, 129, 0.22)"
                  stroke={palette.primary}
                  strokeWidth="1.8"
                />
                <circle cx="0" cy="-1" r="4.2" fill={palette.secondary} />
              </g>
            )}

            {palette.glyph === 'vector' && (
              <g>
                <polygon
                  points="0,-16 15,-8 15,8 0,16 -15,8 -15,-8"
                  fill="rgba(56, 189, 248, 0.20)"
                  stroke={palette.primary}
                  strokeWidth="1.8"
                />
                <circle cx="0" cy="0" r="4.5" fill={palette.secondary} />
              </g>
            )}

            {palette.glyph === 'cylinder' && (
              <g>
                <ellipse
                  cx="0"
                  cy="-8"
                  rx="14"
                  ry="6"
                  fill="#0f172a"
                  stroke={palette.primary}
                  strokeWidth="1.7"
                />
                <path
                  d="M -14 -8 L -14 7 A 14 6 0 0 0 14 7 L 14 -8"
                  fill="rgba(20, 184, 166, 0.20)"
                  stroke={palette.primary}
                  strokeWidth="1.7"
                />
                <ellipse
                  cx="0"
                  cy="0"
                  rx="14"
                  ry="6"
                  fill="none"
                  stroke={palette.secondary}
                  strokeOpacity="0.7"
                  strokeWidth="1.1"
                />
              </g>
            )}

            {palette.glyph === 'cube' && (
              <g>
                <polygon
                  points="0,-15 15,-7 0,1 -15,-7"
                  fill="rgba(16, 185, 129, 0.28)"
                  stroke={palette.primary}
                  strokeWidth="1.7"
                />
                <polygon
                  points="-15,-7 0,1 0,15 -15,7"
                  fill="rgba(15, 23, 42, 0.92)"
                  stroke={palette.primary}
                  strokeWidth="1.5"
                />
                <polygon
                  points="15,-7 0,1 0,15 15,7"
                  fill="rgba(56, 189, 248, 0.24)"
                  stroke={palette.secondary}
                  strokeWidth="1.5"
                />
              </g>
            )}
          </motion.g>
        </svg>
      </div>
    </div>
  );
}
