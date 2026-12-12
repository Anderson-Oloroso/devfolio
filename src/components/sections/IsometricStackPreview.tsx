import { motion, useReducedMotion } from 'motion/react';
import { Layers } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { ExperienceItem } from '../../types/portfolio';

interface IsometricStackPreviewProps {
  experiences: ExperienceItem[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function IsometricStackPreview({
  experiences,
  selectedId,
  onSelect,
}: IsometricStackPreviewProps) {
  const { pick, t } = useLanguage();
  const reduced = useReducedMotion();
  const activeExp =
    experiences.find((item) => item.id === selectedId) ?? experiences[0];

  const accent =
    activeExp.id === 'softplus-oms' ? '#10b981' : '#38bdf8';

  return (
    <div className="surface-card rounded-3xl p-6">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
          <h3 className="font-display text-lg font-bold text-[var(--fg-primary)]">
            {t.career.isometricHeading}
          </h3>
        </div>
      </div>

      <p className="mt-1.5 text-xs text-[var(--fg-muted)]">
        {t.career.isometricHint}
      </p>

      {/* Role Selector Pills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {experiences.map((exp) => {
          const isSelected = exp.id === activeExp.id;
          return (
            <button
              key={exp.id}
              type="button"
              onClick={() => onSelect(exp.id)}
              aria-pressed={isSelected}
              className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
                isSelected
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]'
              }`}
            >
              {exp.organization}
            </button>
          );
        })}
      </div>

      {/* Animated 3D Isometric 4-Layer Stack SVG */}
      <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[#080d17] p-3">
        <svg
          viewBox="0 0 280 210"
          className="mx-auto h-48 w-full max-w-[280px]"
          aria-hidden="true"
        >
          {/* Vertical Laser Axis */}
          <line
            x1="140"
            y1="16"
            x2="140"
            y2="194"
            stroke={accent}
            strokeOpacity="0.35"
            strokeDasharray="4 4"
          />

          {activeExp.architectureLayers.map((layer, idx) => {
            const baseY = 44 + idx * 38;
            return (
              <motion.g
                key={`${activeExp.id}-${idx}`}
                initial={reduced ? false : { opacity: 0, y: -10 }}
                animate={
                  reduced
                    ? { opacity: 1, y: 0 }
                    : {
                        opacity: 1,
                        y: [0, -3.5, 0],
                      }
                }
                transition={{
                  opacity: { duration: 0.35, delay: idx * 0.07 },
                  y: {
                    duration: 3.2,
                    delay: idx * 0.28,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                }}
              >
                {/* Isometric Rhombus Slab */}
                <polygon
                  points={`140,${baseY - 18} 226,${baseY} 140,${baseY + 18} 54,${baseY}`}
                  fill="rgba(15, 23, 42, 0.88)"
                  stroke={idx === 0 ? accent : 'rgba(148, 163, 184, 0.42)'}
                  strokeWidth={idx === 0 ? '2' : '1.3'}
                />
                <circle cx="140" cy={baseY} r="3.2" fill={accent} />
                <text
                  x="140"
                  y={baseY + 3}
                  textAnchor="middle"
                  fill="#f8fafc"
                  fontSize="7.4"
                  fontFamily="JetBrains Mono"
                >
                  0{idx + 1} · {pick(layer).slice(0, 22)}
                </text>
              </motion.g>
            );
          })}

          {/* Scanning Vertical Ring */}
          {!reduced && (
            <motion.ellipse
              cx="140"
              rx="74"
              ry="13"
              fill="none"
              stroke={accent}
              strokeOpacity="0.55"
              strokeWidth="1.2"
              animate={{ cy: [38, 166, 38] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
        </svg>
      </div>
    </div>
  );
}
