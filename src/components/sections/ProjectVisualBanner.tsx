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

const SPRING = {
  type: 'spring' as const,
  stiffness: 240,
  damping: 21,
};

export function ProjectVisualBanner({
  project,
  size = 'card',
  forceExploded = false,
}: ProjectVisualBannerProps) {
  const { lang } = useLanguage();
  const reduced = Boolean(useReducedMotion());
  const [manualExploded, setManualExploded] = useState<boolean>(size === 'modal');
  const [hoverExploded, setHoverExploded] = useState<boolean>(false);

  const isExploded = size === 'modal' ? manualExploded : forceExploded || hoverExploded;
  const heightClass = size === 'modal' ? 'h-56 sm:h-64' : 'h-48';

  const glowColor = project.categories.includes('security')
    ? 'rgba(16, 185, 129, 0.28)'
    : project.categories.includes('ai_rag')
      ? 'rgba(56, 189, 248, 0.28)'
      : 'rgba(20, 184, 166, 0.26)';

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
      {/* Cohesive High-Contrast Dark Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundSize: '24px 24px',
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.15) 1px, transparent 1px)',
        }}
      />

      {/* Ambient Core Illumination */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: isExploded ? 1.32 : 0.92,
          opacity: isExploded ? 0.95 : 0.55,
        }}
        transition={SPRING}
        className="pointer-events-none absolute top-1/2 left-1/2 h-40 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
        style={{
          background: `radial-gradient(circle, ${glowColor}, transparent 72%)`,
        }}
      />

      {/* Top Cohesive Dark Telemetry Header */}
      <div className="relative z-10 flex items-center justify-between px-3.5 pt-3">
        <span className="font-mono inline-flex items-center gap-1.5 rounded-md border border-slate-700/70 bg-slate-900/80 px-2 py-0.5 text-[10px] font-medium text-slate-300 backdrop-blur-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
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
                <span>{lang === 'en' ? 'Assemble' : 'Armar'}</span>
              </>
            ) : (
              <>
                <Boxes className="h-3 w-3" aria-hidden="true" />
                <span>{lang === 'en' ? 'Disassemble' : 'Desarmar'}</span>
              </>
            )}
          </button>
        ) : (
          <span className="font-mono rounded-md border border-slate-700/60 bg-slate-900/75 px-2 py-0.5 text-[9.5px] font-semibold text-emerald-400">
            {isExploded
              ? lang === 'en'
                ? 'EXPLODED'
                : 'DESARMADO'
              : project.year}
          </span>
        )}
      </div>

      {/* 14 Unique Bespoke Dark-Contrast Kinetic Scenes */}
      <div
        aria-hidden="true"
        className="relative z-10 flex h-[calc(100%-28px)] w-full items-center justify-center px-3"
      >
        {/* 1. PRISMA VAULT — Zero-Knowledge E2EE Exploding Hexagonal Vault Rings */}
        {project.id === 'prisma-vault' && (
          <svg viewBox="0 0 320 144" className="h-full w-full max-w-[320px]">
            <motion.circle
              cx="160"
              cy="72"
              r="50"
              fill="none"
              stroke="#10b981"
              strokeWidth="1.5"
              strokeDasharray="10 6"
              animate={
                reduced
                  ? undefined
                  : { rotate: 360, scale: isExploded ? 1.16 : 0.96 }
              }
              transition={{
                rotate: { duration: 22, repeat: Infinity, ease: 'linear' },
                scale: SPRING,
              }}
              style={{ transformOrigin: '160px 72px' }}
            />
            <motion.circle
              cx="160"
              cy="72"
              r="36"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="1.3"
              strokeDasharray="6 8"
              animate={
                reduced
                  ? undefined
                  : { rotate: -360, scale: isExploded ? 1.22 : 0.94 }
              }
              transition={{
                rotate: { duration: 15, repeat: Infinity, ease: 'linear' },
                scale: SPRING,
              }}
              style={{ transformOrigin: '160px 72px' }}
            />
            {/* 4 Locking Cryptographic Plates that slide outward on explode */}
            {[
              { label: 'Argon2id', dx: -88, dy: -34, dockX: -66, dockY: -22, c: '#38bdf8' },
              { label: 'XChaCha20', dx: 88, dy: -34, dockX: 66, dockY: -22, c: '#10b981' },
              { label: 'BIP-39 24w', dx: -88, dy: 34, dockX: -66, dockY: 22, c: '#94a3b8' },
              { label: 'WebAuthn', dx: 88, dy: 34, dockX: 66, dockY: 22, c: '#f59e0b' },
            ].map((chip) => (
              <motion.g
                key={chip.label}
                animate={{
                  x: 160 + (isExploded ? chip.dx : chip.dockX),
                  y: 72 + (isExploded ? chip.dy : chip.dockY),
                  scale: isExploded ? 1.05 : 0.9,
                }}
                transition={SPRING}
              >
                <rect
                  x="-35"
                  y="-11"
                  width="70"
                  height="22"
                  rx="6"
                  fill="#0f172a"
                  stroke={chip.c}
                  strokeOpacity="0.65"
                />
                <text
                  x="0"
                  y="3"
                  textAnchor="middle"
                  fill={chip.c}
                  fontSize="8"
                  fontFamily="JetBrains Mono"
                >
                  {chip.label}
                </text>
              </motion.g>
            ))}
            <motion.g
              animate={{ scale: isExploded ? 1.38 : 1 }}
              transition={SPRING}
              style={{ transformOrigin: '160px 72px' }}
            >
              <polygon
                points="160,48 181,58 181,82 160,96 139,82 139,58"
                fill="rgba(16,185,129,0.20)"
                stroke="#10b981"
                strokeWidth="2"
              />
              <circle cx="160" cy="72" r="5.5" fill="#10b981" />
            </motion.g>
          </svg>
        )}

        {/* 2. ORION LINK — FTTH Fiber-Optic Splitter & 3 Fan-Out ONU Terminals */}
        {project.id === 'orion-link' && (
          <svg viewBox="0 0 320 144" className="h-full w-full max-w-[320px]">
            {/* OLT -> NAP trunk fiber */}
            <line x1="42" y1="72" x2="148" y2="72" stroke="#38bdf8" strokeWidth="2.4" />
            {[-38, 0, 38].map((offset, idx) => {
              const targetY = 72 + (isExploded ? offset * 1.18 : offset * 0.52);
              return (
                <g key={idx}>
                  <motion.path
                    animate={{
                      d: `M 148 72 C 192 72, 214 ${targetY}, 268 ${targetY}`,
                    }}
                    transition={SPRING}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2"
                    strokeDasharray="8 6"
                  />
                  <motion.g
                    animate={{
                      x: isExploded ? 274 : 260,
                      y: targetY,
                      scale: isExploded ? 1.12 : 0.94,
                    }}
                    transition={SPRING}
                  >
                    <rect
                      x="-26"
                      y="-10"
                      width="52"
                      height="20"
                      rx="5"
                      fill="#0f172a"
                      stroke="#10b981"
                      strokeWidth="1.4"
                    />
                    <text
                      x="0"
                      y="3"
                      textAnchor="middle"
                      fill="#34d399"
                      fontSize="7.4"
                      fontFamily="JetBrains Mono"
                    >
                      -18.{idx + 2}dBm
                    </text>
                  </motion.g>
                </g>
              );
            })}
            {/* OLT & NAP Nodes */}
            <motion.g
              animate={{ x: isExploded ? 34 : 44, scale: isExploded ? 1.15 : 1 }}
              transition={SPRING}
              style={{ transformOrigin: '44px 72px' }}
            >
              <circle cx="0" cy="72" r="15" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
              <text x="0" y="75" textAnchor="middle" fill="#e2e8f0" fontSize="8" fontFamily="JetBrains Mono">
                OLT
              </text>
            </motion.g>
            <motion.g
              animate={{ scale: isExploded ? 1.28 : 1 }}
              transition={SPRING}
              style={{ transformOrigin: '148px 72px' }}
            >
              <polygon
                points="148,54 166,72 148,90 130,72"
                fill="#0f172a"
                stroke="#10b981"
                strokeWidth="2"
              />
              <text x="148" y="75" textAnchor="middle" fill="#10b981" fontSize="7.5" fontFamily="JetBrains Mono">
                NAP
              </text>
            </motion.g>
          </svg>
        )}

        {/* 3. SIBILA DESK — 7-Column SQL KPI Spectrum + Expanding Qdrant 3072d Prism */}
        {project.id === 'sibila-desk-backend' && (
          <svg viewBox="0 0 320 144" className="h-full w-full max-w-[320px]">
            {[34, 56, 44, 72, 60, 82, 68].map((h, i) => (
              <motion.rect
                key={i}
                animate={{
                  x: (isExploded ? 16 : 26) + i * (isExploded ? 22 : 19),
                  y: 114 - (isExploded ? h * 1.14 : h),
                  height: isExploded ? h * 1.14 : h,
                }}
                transition={SPRING}
                width="13"
                rx="3.5"
                fill={i % 2 === 0 ? '#10b981' : '#38bdf8'}
              />
            ))}
            <motion.line
              x1="168"
              y1="72"
              x2="218"
              y2="72"
              stroke="#38bdf8"
              strokeWidth="1.8"
              strokeDasharray="4 4"
              animate={{ opacity: isExploded ? 1 : 0.45 }}
            />
            <motion.g
              animate={{
                x: isExploded ? 256 : 244,
                y: 72,
                scale: isExploded ? 1.28 : 1,
                rotate: isExploded ? 30 : 0,
              }}
              transition={SPRING}
            >
              <polygon
                points="0,-30 26,-15 26,15 0,30 -26,15 -26,-15"
                fill="rgba(56,189,248,0.18)"
                stroke="#38bdf8"
                strokeWidth="1.9"
              />
              <circle r="8" fill="#10b981" />
            </motion.g>
            <text x="24" y="22" fill="#94a3b8" fontSize="8" fontFamily="JetBrains Mono">
              7 SQL KPIs ↔ Qdrant 3072d
            </text>
          </svg>
        )}

        {/* 4. ECOSFERA — Symmetrical Audio Spectrum & Expanding SQLite 768d Vinyl Core */}
        {project.id === 'ecosfera' && (
          <svg viewBox="0 0 320 144" className="h-full w-full max-w-[320px]">
            {/* Left & Right Equalizer Banks that part outward to reveal central vinyl core */}
            {[-4, -3, -2, -1, 1, 2, 3, 4].map((slot, idx) => {
              const barH = 26 + ((Math.abs(slot) * 17) % 52);
              const baseOffset = slot * 20;
              const explodedOffset = slot * 27 + (slot < 0 ? -16 : 16);
              return (
                <motion.rect
                  key={idx}
                  animate={{
                    x: 155 + (isExploded ? explodedOffset : baseOffset),
                    height: isExploded ? barH * 1.2 : barH,
                    y: 72 - (isExploded ? (barH * 1.2) / 2 : barH / 2),
                  }}
                  transition={SPRING}
                  width="9"
                  rx="4.5"
                  fill={Math.abs(slot) % 2 === 0 ? '#38bdf8' : '#10b981'}
                />
              );
            })}
            {/* Central Gemini + SQLite Vinyl Vector Disc */}
            <motion.g
              animate={{
                scale: isExploded ? 1.36 : 0.92,
                rotate: isExploded ? 90 : 0,
              }}
              transition={SPRING}
              style={{ transformOrigin: '160px 72px' }}
            >
              <circle cx="160" cy="72" r="24" fill="#0b1322" stroke="#10b981" strokeWidth="2" />
              <circle cx="160" cy="72" r="15" fill="none" stroke="#38bdf8" strokeDasharray="4 3" />
              <path
                d="M160 61 L163 69 L171 72 L163 75 L160 83 L157 75 L149 72 L157 69 Z"
                fill="#10b981"
              />
            </motion.g>
          </svg>
        )}

        {/* 5. QTRAIL — Radial Semantic Cosine Constellation */}
        {project.id === 'qtrail' && (
          <svg viewBox="0 0 320 144" className="h-full w-full max-w-[320px]">
            {[0, 60, 120, 180, 240, 300].map((deg, idx) => {
              const rad = (deg * Math.PI) / 180;
              const r = isExploded ? 56 : 34;
              const nx = 160 + Math.cos(rad) * r * 1.45;
              const ny = 72 + Math.sin(rad) * r * 0.88;
              return (
                <g key={deg}>
                  <motion.line
                    x1={160}
                    y1={72}
                    animate={{ x2: nx, y2: ny }}
                    transition={SPRING}
                    stroke="rgba(56,189,248,0.45)"
                    strokeWidth="1.4"
                    strokeDasharray="3 3"
                  />
                  <motion.circle
                    animate={{ cx: nx, cy: ny, r: isExploded ? 8.5 : 6 }}
                    transition={SPRING}
                    fill="#0f172a"
                    stroke={idx % 2 === 0 ? '#38bdf8' : '#14b8a6'}
                    strokeWidth="2"
                  />
                </g>
              );
            })}
            <motion.g
              animate={{ scale: isExploded ? 1.32 : 1 }}
              transition={SPRING}
              style={{ transformOrigin: '160px 72px' }}
            >
              <circle cx="160" cy="72" r="15" fill="#0f172a" stroke="#10b981" strokeWidth="2.2" />
              <text x="160" y="75" textAnchor="middle" fill="#34d399" fontSize="7.5" fontFamily="JetBrains Mono">
                0.94
              </text>
            </motion.g>
          </svg>
        )}

        {/* 6. LUEURFLE — 5-Axis OCEAN Pentagonal Radar + 3 Decoupled Repo Capsules */}
        {project.id === 'lueurfle-ecosystem' && (
          <svg viewBox="0 0 320 144" className="h-full w-full max-w-[320px]">
            {/* Left: Pentagonal OCEAN Radar */}
            <motion.g
              animate={{
                x: isExploded ? 78 : 92,
                y: 72,
                scale: isExploded ? 1.2 : 0.96,
              }}
              transition={SPRING}
            >
              <polygon
                points="0,-42 40,-13 25,34 -25,34 -40,-13"
                fill="none"
                stroke="#334155"
                strokeWidth="1.2"
              />
              <polygon
                points="0,-36 35,-11 19,26 -22,30 -28,-9"
                fill="rgba(16,185,129,0.22)"
                stroke="#10b981"
                strokeWidth="2"
              />
              <text x="0" y="3" textAnchor="middle" fill="#e2e8f0" fontSize="8" fontFamily="JetBrains Mono">
                OCEAN
              </text>
            </motion.g>
            {/* Right: 3 Decoupled Repo Capsules that separate vertically */}
            {[
              { name: 'Frontend OOP', c: '#38bdf8', slot: -1 },
              { name: 'Express 5 API', c: '#10b981', slot: 0 },
              { name: 'n8n + Qdrant', c: '#f59e0b', slot: 1 },
            ].map((cap) => (
              <motion.g
                key={cap.name}
                animate={{
                  x: isExploded ? 236 : 222,
                  y: 72 + cap.slot * (isExploded ? 39 : 26),
                  scale: isExploded ? 1.06 : 0.95,
                }}
                transition={SPRING}
              >
                <rect
                  x="-54"
                  y="-12"
                  width="108"
                  height="24"
                  rx="7"
                  fill="#0f172a"
                  stroke={cap.c}
                  strokeWidth="1.5"
                />
                <text
                  x="0"
                  y="3"
                  textAnchor="middle"
                  fill="#f8fafc"
                  fontSize="8"
                  fontFamily="JetBrains Mono"
                >
                  {cap.name}
                </text>
              </motion.g>
            ))}
          </svg>
        )}

        {/* 7. NIGHTOWL — Mini-SOC 360° Perimeter Security Radar & Expanding Shield Brackets */}
        {project.id === 'nightowl' && (
          <svg viewBox="0 0 320 144" className="h-full w-full max-w-[320px]">
            <motion.g
              animate={{ scale: isExploded ? 1.15 : 0.95 }}
              transition={SPRING}
              style={{ transformOrigin: '160px 72px' }}
            >
              <circle cx="160" cy="72" r="46" fill="none" stroke="rgba(16,185,129,0.32)" strokeWidth="1.4" />
              <circle cx="160" cy="72" r="28" fill="none" stroke="rgba(56,189,248,0.28)" strokeWidth="1.2" />
              <line x1="114" y1="72" x2="206" y2="72" stroke="rgba(16,185,129,0.2)" />
              <line x1="160" y1="26" x2="160" y2="118" stroke="rgba(16,185,129,0.2)" />
              {!reduced && (
                <motion.line
                  x1="160"
                  y1="72"
                  x2="200"
                  y2="46"
                  stroke="#10b981"
                  strokeWidth="2.5"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                  style={{ transformOrigin: '160px 72px' }}
                />
              )}
              <circle cx="182" cy="54" r="3.5" fill="#f59e0b" />
              <circle cx="140" cy="88" r="3.5" fill="#10b981" />
            </motion.g>
            {/* 4 Tactical OWASP Shield Brackets that slide outward on explode */}
            {[
              { x: -1, y: -1, label: 'DNS TXT' },
              { x: 1, y: -1, label: 'TLS 1.3' },
              { x: -1, y: 1, label: 'SHA-256' },
              { x: 1, y: 1, label: 'OWASP' },
            ].map((b) => (
              <motion.g
                key={b.label}
                animate={{
                  x: 160 + b.x * (isExploded ? 104 : 74),
                  y: 72 + b.y * (isExploded ? 42 : 28),
                  opacity: isExploded ? 1 : 0.7,
                }}
                transition={SPRING}
              >
                <rect x="-26" y="-9" width="52" height="18" rx="4" fill="#0f172a" stroke="#f59e0b" strokeOpacity="0.6" />
                <text x="0" y="3" textAnchor="middle" fill="#fbbf24" fontSize="7.4" fontFamily="JetBrains Mono">
                  {b.label}
                </text>
              </motion.g>
            ))}
          </svg>
        )}

        {/* 8. MINERVA LIB — Dark-Contrast Fan-Out Library Volumes & MySQL Pool Rail (ZERO white PNG!) */}
        {project.id === 'minerva-ecosystem' && (
          <svg viewBox="0 0 320 144" className="h-full w-full max-w-[320px]">
            {/* MySQL 8 Connection Pool Bus */}
            <rect
              x="46"
              y="112"
              width="228"
              height="18"
              rx="6"
              fill="#0f172a"
              stroke="#38bdf8"
              strokeOpacity="0.6"
            />
            <text x="160" y="124" textAnchor="middle" fill="#38bdf8" fontSize="7.8" fontFamily="JetBrains Mono">
              MySQL 8 Pools · Loans · Sales · RBAC
            </text>
            {/* 5 Architectural Book Spines that levitate & fan open on hover/explode */}
            {[-2, -1, 0, 1, 2].map((slot) => {
              const color =
                slot === 0 ? '#10b981' : Math.abs(slot) === 1 ? '#38bdf8' : '#14b8a6';
              return (
                <motion.g
                  key={slot}
                  animate={{
                    x: 160 + slot * (isExploded ? 42 : 27),
                    y: isExploded ? 62 - (2 - Math.abs(slot)) * 7 : 68,
                    rotate: isExploded ? slot * 9 : 0,
                    scale: isExploded && slot === 0 ? 1.18 : 1,
                  }}
                  transition={SPRING}
                >
                  <rect
                    x="-11"
                    y="-34"
                    width="22"
                    height="64"
                    rx="4"
                    fill="#0f172a"
                    stroke={color}
                    strokeWidth="1.7"
                  />
                  <line x1="-6" y1="-22" x2="6" y2="-22" stroke={color} strokeWidth="1.5" />
                  <line x1="-6" y1="-15" x2="6" y2="-15" stroke="#64748b" strokeWidth="1.2" />
                  <circle cx="0" cy="16" r="3" fill={color} />
                </motion.g>
              );
            })}
          </svg>
        )}

        {/* 9. KARENFLIX — Dark-Contrast 3D Widescreen Media Triptych & Time-Decay Curve (ZERO white PNG!) */}
        {project.id === 'karenflix-backend' && (
          <svg viewBox="0 0 320 144" className="h-full w-full max-w-[320px]">
            {/* Left & Right Widescreen Media Frames fanning behind Center Feature Screen */}
            {[-1, 1].map((dir) => (
              <motion.g
                key={dir}
                animate={{
                  x: 160 + dir * (isExploded ? 84 : 38),
                  y: isExploded ? 66 : 68,
                  rotate: isExploded ? dir * 8 : dir * 3,
                  scale: isExploded ? 0.96 : 0.86,
                }}
                transition={SPRING}
              >
                <rect
                  x="-42"
                  y="-28"
                  width="84"
                  height="54"
                  rx="7"
                  fill="#0b1323"
                  stroke="#38bdf8"
                  strokeOpacity="0.65"
                  strokeWidth="1.4"
                />
                <polygon points="-6,-8 10,0 -6,8" fill="#38bdf8" fillOpacity="0.65" />
              </motion.g>
            ))}
            {/* Center Hero Cinema Screen + Time-Decayed Ranking Curve (t1/2 = 180d) */}
            <motion.g
              animate={{
                x: 160,
                y: 66,
                scale: isExploded ? 1.18 : 1,
              }}
              transition={SPRING}
            >
              <rect
                x="-52"
                y="-34"
                width="104"
                height="66"
                rx="8"
                fill="#0f172a"
                stroke="#10b981"
                strokeWidth="2"
              />
              {/* Exponential Time-Decay Ranking Curve */}
              <path
                d="M -38 -18 C -18 6, 8 16, 38 20"
                fill="none"
                stroke="#10b981"
                strokeWidth="2.2"
              />
              <circle cx="-38" cy="-18" r="3.2" fill="#f59e0b" />
              <circle cx="-4" cy="6" r="3.2" fill="#10b981" />
              <text x="0" y="-16" textAnchor="middle" fill="#e2e8f0" fontSize="7.4" fontFamily="JetBrains Mono">
                70% Decay · ACID
              </text>
            </motion.g>
          </svg>
        )}

        {/* 10. TESSA — Bezier-Wired n8n Enterprise RAG Workflow Canvas */}
        {project.id === 'tessa' && (
          <svg viewBox="0 0 320 144" className="h-full w-full max-w-[320px]">
            {/* Bezier Workflow Cables */}
            <motion.path
              animate={{
                d: isExploded
                  ? 'M 52 72 L 154 72 M 154 72 C 198 72, 212 36, 258 36 M 154 72 C 198 72, 212 108, 258 108'
                  : 'M 74 72 L 154 72 M 154 72 C 188 72, 200 48, 236 48 M 154 72 C 188 72, 200 96, 236 96',
              }}
              transition={SPRING}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="1.8"
            />
            {/* Node 1: PDF Trigger */}
            <motion.g
              animate={{ x: isExploded ? 48 : 70, y: 72, scale: isExploded ? 1.08 : 0.96 }}
              transition={SPRING}
            >
              <rect x="-32" y="-14" width="64" height="28" rx="8" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.6" />
              <text x="0" y="3" textAnchor="middle" fill="#fbbf24" fontSize="7.8" fontFamily="JetBrains Mono">
                PDF Docs
              </text>
            </motion.g>
            {/* Node 2: n8n Gemini Agent */}
            <motion.g
              animate={{ x: 154, y: 72, scale: isExploded ? 1.18 : 1 }}
              transition={SPRING}
            >
              <rect x="-36" y="-17" width="72" height="34" rx="9" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
              <text x="0" y="3" textAnchor="middle" fill="#34d399" fontSize="8" fontFamily="JetBrains Mono">
                n8n Gemini
              </text>
            </motion.g>
            {/* Node 3 & 4: Qdrant & MongoDB */}
            {[
              { label: 'Qdrant KB', c: '#38bdf8', dir: -1 },
              { label: 'Mongo Mem', c: '#10b981', dir: 1 },
            ].map((n) => (
              <motion.g
                key={n.label}
                animate={{
                  x: isExploded ? 262 : 240,
                  y: 72 + n.dir * (isExploded ? 36 : 24),
                  scale: isExploded ? 1.08 : 0.95,
                }}
                transition={SPRING}
              >
                <rect x="-36" y="-12" width="72" height="24" rx="7" fill="#0f172a" stroke={n.c} strokeWidth="1.5" />
                <text x="0" y="3" textAnchor="middle" fill="#e2e8f0" fontSize="7.5" fontFamily="JetBrains Mono">
                  {n.label}
                </text>
              </motion.g>
            ))}
          </svg>
        )}

        {/* 11. LOTUS NEO — Blooming Geometric Vector Lotus & Custom Domain Portal */}
        {project.id === 'lotusneo' && (
          <svg viewBox="0 0 320 144" className="h-full w-full max-w-[320px]">
            {/* Browser Portal Frame */}
            <rect
              x="44"
              y="18"
              width="232"
              height="108"
              rx="10"
              fill="#0b1220"
              stroke="#1e293b"
              strokeWidth="1.5"
            />
            <circle cx="58" cy="30" r="2.6" fill="#10b981" />
            <circle cx="68" cy="30" r="2.6" fill="#38bdf8" />
            <text x="160" y="33" textAnchor="middle" fill="#94a3b8" fontSize="7.8" fontFamily="JetBrains Mono">
              https://lotusneo.dev · SRI
            </text>
            {/* 5 Geometric Lotus Petals that bloom/unfold outward on hover/explode */}
            {[-2, -1, 0, 1, 2].map((petal) => (
              <motion.g
                key={petal}
                animate={{
                  rotate: petal * (isExploded ? 24 : 11),
                  scale: isExploded ? 1.2 : 0.95,
                }}
                transition={SPRING}
                style={{ transformOrigin: '160px 102px' }}
              >
                <polygon
                  points="160,50 172,78 160,102 148,78"
                  fill="rgba(16, 185, 129, 0.18)"
                  stroke={petal === 0 ? '#10b981' : '#38bdf8'}
                  strokeWidth="1.6"
                />
              </motion.g>
            ))}
          </svg>
        )}

        {/* 12. TECH-ZONE — Dark-Contrast Normalized PostgreSQL 3-Table ER Blueprint */}
        {project.id === 'tech-zone' && (
          <svg viewBox="0 0 320 144" className="h-full w-full max-w-[320px]">
            {/* PK -> FK Crow's-Foot Relational Connectors */}
            <motion.line
              animate={{ x1: isExploded ? 86 : 104, x2: isExploded ? 234 : 216 }}
              transition={SPRING}
              y1="72"
              y2="72"
              stroke="#10b981"
              strokeWidth="1.8"
            />
            {[
              { name: 'suppliers', sub: 'PK id_sup', slot: -1, c: '#38bdf8' },
              { name: 'sales_plpgsql', sub: 'FK + Trigger', slot: 0, c: '#10b981' },
              { name: 'products', sub: 'PK + Index', slot: 1, c: '#14b8a6' },
            ].map((tbl) => (
              <motion.g
                key={tbl.name}
                animate={{
                  x: 160 + tbl.slot * (isExploded ? 96 : 74),
                  y: 72 + (tbl.slot === 0 && isExploded ? -6 : 0),
                  scale: isExploded && tbl.slot === 0 ? 1.16 : 0.98,
                }}
                transition={SPRING}
              >
                <rect
                  x="-42"
                  y="-26"
                  width="84"
                  height="52"
                  rx="6"
                  fill="#0f172a"
                  stroke={tbl.c}
                  strokeWidth="1.6"
                />
                <line x1="-42" y1="-8" x2="42" y2="-8" stroke={tbl.c} strokeOpacity="0.45" />
                <text x="0" y="-14" textAnchor="middle" fill="#f8fafc" fontSize="7.4" fontFamily="JetBrains Mono">
                  {tbl.name}
                </text>
                <text x="0" y="9" textAnchor="middle" fill={tbl.c} fontSize="7" fontFamily="JetBrains Mono">
                  {tbl.sub}
                </text>
              </motion.g>
            ))}
          </svg>
        )}

        {/* 13. MASTERPASS — Opening AES-128 Cryptographic Padlock & Separating Entropy Wheels */}
        {project.id === 'master-pass' && (
          <svg viewBox="0 0 320 144" className="h-full w-full max-w-[320px]">
            {/* Left & Right Entropy Byte Tumblers */}
            {[-1, 1].map((side) => (
              <motion.g
                key={side}
                animate={{
                  x: 160 + side * (isExploded ? 94 : 62),
                  y: 76,
                  scale: isExploded ? 1.08 : 0.92,
                }}
                transition={SPRING}
              >
                <rect x="-34" y="-18" width="68" height="36" rx="7" fill="#0f172a" stroke="#38bdf8" strokeOpacity="0.7" />
                <text x="0" y="-2" textAnchor="middle" fill="#38bdf8" fontSize="7.5" fontFamily="JetBrains Mono">
                  {side < 0 ? 'AES-128' : 'SHA-256'}
                </text>
                <text x="0" y="11" textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="JetBrains Mono">
                  {side < 0 ? 'Fernet' : 'secrets'}
                </text>
              </motion.g>
            ))}
            {/* Central Padlock Shackle that physically unlocks/lifts upward on explode */}
            <motion.path
              d="M 145 64 L 145 46 A 15 15 0 0 1 175 46 L 175 64"
              fill="none"
              stroke="#10b981"
              strokeWidth="3.5"
              strokeLinecap="round"
              animate={{ y: isExploded ? -13 : 0 }}
              transition={SPRING}
            />
            <motion.g
              animate={{ scale: isExploded ? 1.16 : 1 }}
              transition={SPRING}
              style={{ transformOrigin: '160px 84px' }}
            >
              <rect
                x="136"
                y="62"
                width="48"
                height="42"
                rx="8"
                fill="#0f172a"
                stroke="#10b981"
                strokeWidth="2"
              />
              <circle cx="160" cy="80" r="4.5" fill="#f59e0b" />
              <line x1="160" y1="84" x2="160" y2="93" stroke="#f59e0b" strokeWidth="2.5" />
            </motion.g>
          </svg>
        )}

        {/* 14. NODE EXPRESS CORE — Hexagonal 6-Container Docker Compose Cluster */}
        {project.id === 'node-express-core' && (
          <svg viewBox="0 0 320 144" className="h-full w-full max-w-[320px]">
            {[0, 60, 120, 180, 240, 300].map((deg, idx) => {
              const rad = (deg * Math.PI) / 180;
              const dist = isExploded ? 54 : 33;
              const px = 160 + Math.cos(rad) * dist * 1.48;
              const py = 72 + Math.sin(rad) * dist * 0.86;
              return (
                <g key={deg}>
                  <motion.line
                    x1={160}
                    y1={72}
                    animate={{ x2: px, y2: py }}
                    transition={SPRING}
                    stroke="#10b981"
                    strokeOpacity="0.4"
                    strokeDasharray="3 3"
                  />
                  <motion.g
                    animate={{
                      x: px,
                      y: py,
                      scale: isExploded ? 1.12 : 0.94,
                    }}
                    transition={SPRING}
                  >
                    <rect
                      x="-20"
                      y="-11"
                      width="40"
                      height="22"
                      rx="5"
                      fill="#0f172a"
                      stroke={idx % 2 === 0 ? '#38bdf8' : '#10b981'}
                      strokeWidth="1.5"
                    />
                    <text x="0" y="3" textAnchor="middle" fill="#e2e8f0" fontSize="7.4" fontFamily="JetBrains Mono">
                      M0{idx + 1}
                    </text>
                  </motion.g>
                </g>
              );
            })}
            <motion.g
              animate={{ scale: isExploded ? 1.28 : 0.96 }}
              transition={SPRING}
              style={{ transformOrigin: '160px 72px' }}
            >
              <circle cx="160" cy="72" r="16" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
              <text x="160" y="75" textAnchor="middle" fill="#fbbf24" fontSize="7.2" fontFamily="JetBrains Mono">
                MySQL8
              </text>
            </motion.g>
          </svg>
        )}
      </div>
    </div>
  );
}
