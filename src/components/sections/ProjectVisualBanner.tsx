import { motion, useReducedMotion } from 'motion/react';
import type { ProjectItem } from '../../types/portfolio';
import { useLanguage } from '../../context/LanguageContext';

interface ProjectVisualBannerProps {
  project: ProjectItem;
  size?: 'card' | 'modal';
}

export function ProjectVisualBanner({
  project,
  size = 'card',
}: ProjectVisualBannerProps) {
  const { pick } = useLanguage();
  const reduced = useReducedMotion();
  const heightClass = size === 'modal' ? 'h-52 sm:h-60' : 'h-44';

  // Projects with real verified architectural diagrams get an interactive framed schematic preview
  if (project.diagramUrl && size === 'card') {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[#080c14]`}
      >
        <img
          src={project.diagramUrl}
          alt={`${pick(project.title)} schematic`}
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-85 transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#070a10] via-[#070a10]/35 to-transparent"
        />
        <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between">
          <span className="font-mono rounded-lg border border-emerald-400/35 bg-black/70 px-2.5 py-1 text-[10px] font-semibold text-emerald-300 backdrop-blur-sm">
            {project.repoName} · SQL InnoDB
          </span>
          {!reduced && (
            <motion.span
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]"
            />
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`relative ${heightClass} w-full overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[#080d17] text-slate-100 select-none`}
    >
      {/* Subtle Blueprint Grid Overlay */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundSize: '24px 24px',
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.16) 1px, transparent 1px)',
        }}
      />

      {/* Ambient Radial Glow per Project Category */}
      <div
        className="absolute -top-12 left-1/2 h-44 w-72 -translate-x-1/2 rounded-full opacity-35 blur-2xl"
        style={{
          background: project.categories.includes('security')
            ? 'radial-gradient(circle, #10b981, transparent 70%)'
            : project.categories.includes('ai_rag')
              ? 'radial-gradient(circle, #38bdf8, transparent 70%)'
              : 'radial-gradient(circle, #14b8a6, transparent 70%)',
        }}
      />

      {/* Bespoke Animated Schematic by Project ID */}
      <div className="relative z-10 flex h-full w-full items-center justify-center px-4">
        {project.id === 'prisma-vault' && (
          <svg viewBox="0 0 320 150" className="h-full w-full max-w-[320px]">
            {/* Rotating Outer Cryptographic Ring */}
            <motion.circle
              cx="160"
              cy="75"
              r="52"
              fill="none"
              stroke="#10b981"
              strokeWidth="1.5"
              strokeDasharray="10 6"
              animate={reduced ? undefined : { rotate: 360 }}
              transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '160px 75px' }}
            />
            <motion.circle
              cx="160"
              cy="75"
              r="38"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="1.2"
              strokeDasharray="6 8"
              animate={reduced ? undefined : { rotate: -360 }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '160px 75px' }}
            />
            {/* Zero-Knowledge Core Shield */}
            <polygon
              points="160,47 183,58 183,82 160,99 137,82 137,58"
              fill="rgba(16,185,129,0.16)"
              stroke="#10b981"
              strokeWidth="2"
            />
            <circle cx="160" cy="73" r="6" fill="#10b981" />
            {/* Left & Right E2EE Stream Tags */}
            <rect x="12" y="24" width="84" height="24" rx="6" fill="#0f172a" stroke="#1e293b" />
            <text x="20" y="39" fill="#38bdf8" fontSize="8.5" fontFamily="JetBrains Mono">
              Argon2id 64M
            </text>
            <rect x="224" y="24" width="84" height="24" rx="6" fill="#0f172a" stroke="#1e293b" />
            <text x="231" y="39" fill="#10b981" fontSize="8.5" fontFamily="JetBrains Mono">
              XChaCha20
            </text>
            <rect x="12" y="102" width="84" height="24" rx="6" fill="#0f172a" stroke="#1e293b" />
            <text x="20" y="117" fill="#94a3b8" fontSize="8.5" fontFamily="JetBrains Mono">
              BIP-39 24w
            </text>
            <rect x="224" y="102" width="84" height="24" rx="6" fill="#0f172a" stroke="#1e293b" />
            <text x="231" y="117" fill="#f59e0b" fontSize="8.5" fontFamily="JetBrains Mono">
              WebAuthn RLS
            </text>
            {!reduced && (
              <motion.circle
                r="3"
                fill="#34d399"
                animate={{ cx: [96, 137], cy: [36, 68], opacity: [0, 1, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}
          </svg>
        )}

        {project.id === 'orion-link' && (
          <svg viewBox="0 0 320 150" className="h-full w-full max-w-[320px]">
            {/* FTTH Optical Path OLT -> NAP -> ONU */}
            <path
              d="M 32 78 C 88 32, 132 124, 188 76 C 226 42, 262 96, 290 74"
              fill="none"
              stroke="rgba(56,189,248,0.28)"
              strokeWidth="3"
            />
            <motion.path
              d="M 32 78 C 88 32, 132 124, 188 76 C 226 42, 262 96, 290 74"
              fill="none"
              stroke="#10b981"
              strokeWidth="2.5"
              strokeDasharray="16 24"
              animate={reduced ? undefined : { strokeDashoffset: [80, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
            />
            {[
              { x: 36, y: 78, label: 'OLT Core', sub: 'Tx +2.5 dBm' },
              { x: 162, y: 88, label: 'NAP Box', sub: '1:16 Split' },
              { x: 282, y: 74, label: 'ONU CPE', sub: '-18.4 dBm OK' },
            ].map((n) => (
              <g key={n.label}>
                <circle cx={n.x} cy={n.y} r="10" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
                <circle cx={n.x} cy={n.y} r="4" fill="#38bdf8" />
                <text
                  x={n.x}
                  y={n.y - 18}
                  textAnchor="middle"
                  fill="#f1f5f9"
                  fontSize="9"
                  fontWeight="600"
                  fontFamily="JetBrains Mono"
                >
                  {n.label}
                </text>
                <text
                  x={n.x}
                  y={n.y + 24}
                  textAnchor="middle"
                  fill="#34d399"
                  fontSize="8"
                  fontFamily="JetBrains Mono"
                >
                  {n.sub}
                </text>
              </g>
            ))}
          </svg>
        )}

        {project.id === 'sibila-desk-backend' && (
          <svg viewBox="0 0 320 150" className="h-full w-full max-w-[320px]">
            {/* 7 SQL KPI Bars + Qdrant 3072d Sync */}
            {[38, 62, 48, 78, 66, 86, 72].map((h, i) => (
              <motion.rect
                key={i}
                x={24 + i * 22}
                y={116 - h}
                width="14"
                height={h}
                rx="3"
                fill={i % 2 === 0 ? '#10b981' : '#38bdf8'}
                initial={reduced ? false : { scaleY: 0.35 }}
                animate={reduced ? undefined : { scaleY: [0.75, 1, 0.85, 1] }}
                transition={{
                  duration: 2.6,
                  delay: i * 0.14,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{ transformOrigin: `${31 + i * 22}px 116px` }}
              />
            ))}
            <text x="24" y="24" fill="#94a3b8" fontSize="8.5" fontFamily="JetBrains Mono">
              7 SQL KPIs · Express 5 OOP
            </text>
            <g transform="translate(235, 76)">
              <polygon
                points="0,-34 30,-17 30,17 0,34 -30,17 -30,-17"
                fill="rgba(56,189,248,0.14)"
                stroke="#38bdf8"
                strokeWidth="1.8"
              />
              <motion.circle
                r="9"
                fill="#10b981"
                animate={reduced ? undefined : { scale: [0.85, 1.15, 0.85] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <text
                x="0"
                y="49"
                textAnchor="middle"
                fill="#38bdf8"
                fontSize="8"
                fontFamily="JetBrains Mono"
              >
                Qdrant 3072d
              </text>
            </g>
          </svg>
        )}

        {project.id === 'ecosfera' && (
          <svg viewBox="0 0 320 150" className="h-full w-full max-w-[320px]">
            {/* 16-Bar Conversational Audio & Vector Studio Spectrum */}
            {Array.from({ length: 16 }).map((_, idx) => {
              const base = 24 + ((idx * 19) % 58);
              return (
                <motion.rect
                  key={idx}
                  x={28 + idx * 17}
                  y={75 - base / 2}
                  width="9"
                  height={base}
                  rx="4.5"
                  fill={idx % 3 === 0 ? '#10b981' : idx % 2 === 0 ? '#38bdf8' : '#14b8a6'}
                  animate={
                    reduced
                      ? undefined
                      : {
                          scaleY: [0.45, 1.15, 0.6, 1],
                        }
                  }
                  transition={{
                    duration: 1.5 + (idx % 4) * 0.25,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{ transformOrigin: `${32 + idx * 17}px 75px` }}
                />
              );
            })}
            <rect x="78" y="118" width="164" height="20" rx="10" fill="#0f172a" stroke="#1e293b" />
            <text
              x="160"
              y="131"
              textAnchor="middle"
              fill="#e2e8f0"
              fontSize="8.5"
              fontFamily="JetBrains Mono"
            >
              node:sqlite · 768d Gemini RAG
            </text>
          </svg>
        )}

        {project.id === 'qtrail' && (
          <svg viewBox="0 0 320 150" className="h-full w-full max-w-[320px]">
            {/* Hybrid Vector + Payload Constellation */}
            {[
              [62, 46, 155, 74],
              [74, 108, 155, 74],
              [155, 74, 248, 44],
              [155, 74, 254, 108],
              [62, 46, 74, 108],
              [248, 44, 254, 108],
            ].map(([x1, y1, x2, y2], idx) => (
              <line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="rgba(56,189,248,0.35)"
                strokeWidth="1.4"
                strokeDasharray="4 4"
              />
            ))}
            {[
              { x: 62, y: 46, c: '#38bdf8', t: 'note_01' },
              { x: 74, y: 108, c: '#38bdf8', t: 'keyword' },
              { x: 155, y: 74, c: '#10b981', t: 'Cosine Core' },
              { x: 248, y: 44, c: '#14b8a6', t: 'payload' },
              { x: 254, y: 108, c: '#f59e0b', t: 'match 0.94' },
            ].map((pt, idx) => (
              <g key={pt.t}>
                <motion.circle
                  cx={pt.x}
                  cy={pt.y}
                  r={idx === 2 ? 13 : 8}
                  fill="#0f172a"
                  stroke={pt.c}
                  strokeWidth="2"
                  animate={reduced ? undefined : { scale: [1, 1.12, 1] }}
                  transition={{ duration: 2.2, delay: idx * 0.25, repeat: Infinity }}
                  style={{ transformOrigin: `${pt.x}px ${pt.y}px` }}
                />
                <circle cx={pt.x} cy={pt.y} r="3" fill={pt.c} />
                <text
                  x={pt.x}
                  y={pt.y + 22}
                  textAnchor="middle"
                  fill="#cbd5e1"
                  fontSize="8"
                  fontFamily="JetBrains Mono"
                >
                  {pt.t}
                </text>
              </g>
            ))}
          </svg>
        )}

        {project.id === 'lueurfle-ecosystem' && (
          <svg viewBox="0 0 320 150" className="h-full w-full max-w-[320px]">
            {/* 3-Repo Gateway + OCEAN Pedagogical Bars */}
            {[
              { label: 'O', val: 85, c: '#38bdf8' },
              { label: 'C', val: 92, c: '#10b981' },
              { label: 'E', val: 72, c: '#14b8a6' },
              { label: 'A', val: 90, c: '#10b981' },
              { label: 'N', val: 18, c: '#f59e0b' },
            ].map((trait, idx) => (
              <g key={trait.label} transform={`translate(22, ${24 + idx * 22})`}>
                <text x="0" y="10" fill="#e2e8f0" fontSize="9" fontFamily="JetBrains Mono">
                  {trait.label}
                </text>
                <rect x="16" y="2" width="110" height="9" rx="4.5" fill="#1e293b" />
                <motion.rect
                  x="16"
                  y="2"
                  width={(trait.val / 100) * 110}
                  height="9"
                  rx="4.5"
                  fill={trait.c}
                  initial={reduced ? false : { width: 0 }}
                  whileInView={{ width: (trait.val / 100) * 110 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: idx * 0.08 }}
                />
              </g>
            ))}
            {['UI OOP', 'API Gateway', 'n8n + Qdrant'].map((repo, idx) => (
              <g key={repo} transform={`translate(184, ${22 + idx * 38})`}>
                <rect width="114" height="26" rx="7" fill="#0f172a" stroke="#10b981" strokeWidth="1.3" />
                <text
                  x="57"
                  y="16"
                  textAnchor="middle"
                  fill="#f8fafc"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono"
                >
                  {repo}
                </text>
              </g>
            ))}
          </svg>
        )}

        {project.id === 'nightowl' && (
          <svg viewBox="0 0 320 150" className="h-full w-full max-w-[320px]">
            {/* Mini-SOC Perimeter Radar */}
            <circle cx="160" cy="75" r="54" fill="none" stroke="rgba(16,185,129,0.28)" strokeWidth="1.2" />
            <circle cx="160" cy="75" r="34" fill="none" stroke="rgba(16,185,129,0.28)" strokeWidth="1.2" />
            <line x1="106" y1="75" x2="214" y2="75" stroke="rgba(16,185,129,0.2)" />
            <line x1="160" y1="21" x2="160" y2="129" stroke="rgba(16,185,129,0.2)" />
            {!reduced && (
              <motion.line
                x1="160"
                y1="75"
                x2="206"
                y2="46"
                stroke="#10b981"
                strokeWidth="2.4"
                animate={{ rotate: 360 }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: '160px 75px' }}
              />
            )}
            <circle cx="184" cy="54" r="3.5" fill="#f59e0b" />
            <circle cx="138" cy="92" r="3.5" fill="#10b981" />
            <text x="16" y="26" fill="#f59e0b" fontSize="8.5" fontFamily="JetBrains Mono">
              SPEC-FIRST · OWASP SOC
            </text>
          </svg>
        )}

        {![
          'prisma-vault',
          'orion-link',
          'sibila-desk-backend',
          'ecosfera',
          'qtrail',
          'lueurfle-ecosystem',
          'nightowl',
        ].includes(project.id) && (
          <svg viewBox="0 0 320 150" className="h-full w-full max-w-[320px]">
            {/* Universal Animated 4-Stage Architectural Circuit Blueprint */}
            <line
              x1="44"
              y1="75"
              x2="276"
              y2="75"
              stroke="rgba(56,189,248,0.28)"
              strokeWidth="2"
              strokeDasharray="5 5"
            />
            {!reduced && (
              <motion.circle
                cy="75"
                r="4"
                fill="#10b981"
                animate={{ cx: [44, 276] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}
            {project.topologyNodes.map((node, idx) => {
              const x = 44 + idx * 77;
              return (
                <g key={idx}>
                  <rect
                    x={x - 31}
                    y={idx % 2 === 0 ? 44 : 78}
                    width="62"
                    height="28"
                    rx="7"
                    fill="#0f172a"
                    stroke={idx === 3 ? '#10b981' : '#334155'}
                    strokeWidth="1.4"
                  />
                  <circle cx={x} cy="75" r="4.5" fill={idx % 2 === 0 ? '#10b981' : '#38bdf8'} />
                  <text
                    x={x}
                    y={idx % 2 === 0 ? 61 : 95}
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="7.2"
                    fontFamily="JetBrains Mono"
                  >
                    {pick(node).slice(0, 11)}
                  </text>
                </g>
              );
            })}
            <text
              x="160"
              y="22"
              textAnchor="middle"
              fill="#94a3b8"
              fontSize="8.5"
              fontFamily="JetBrains Mono"
            >
              {project.repoName} · {project.technologies.slice(0, 3).join(' · ')}
            </text>
          </svg>
        )}
      </div>
    </div>
  );
}
