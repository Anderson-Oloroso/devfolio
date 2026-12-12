import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Boxes, Layers, Minimize2 } from 'lucide-react';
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
  const { lang, pick, t } = useLanguage();
  const reduced = Boolean(useReducedMotion());
  const [exploded, setExploded] = useState<boolean>(true);
  const [hoveredLayer, setHoveredLayer] = useState<number | null>(null);

  const activeExp =
    experiences.find((item) => item.id === selectedId) ?? experiences[0];
  const accent = activeExp.id === 'softplus-oms' ? '#10b981' : '#38bdf8';

  const spring = {
    type: 'spring' as const,
    stiffness: 260,
    damping: 22,
  };

  return (
    <div className="surface-card rounded-3xl p-6">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
          <h3 className="font-display text-base font-bold text-[var(--fg-primary)] sm:text-lg">
            {t.career.isometricHeading}
          </h3>
        </div>

        <button
          type="button"
          onClick={() => setExploded((prev) => !prev)}
          className="font-mono inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[10px] font-semibold text-[var(--fg-primary)] transition-colors hover:border-[var(--accent-primary)]"
        >
          {exploded ? (
            <>
              <Minimize2 className="h-3 w-3 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>{lang === 'en' ? 'Assemble' : 'Armar'}</span>
            </>
          ) : (
            <>
              <Boxes className="h-3 w-3 text-[var(--accent-secondary)]" aria-hidden="true" />
              <span>{lang === 'en' ? 'Explode' : 'Desarmar'}</span>
            </>
          )}
        </button>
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

      {/* Interactive Explodable & Scalable 3D Isometric 4-Layer Stack SVG */}
      <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[#070c16] p-3">
        <svg
          viewBox="0 0 280 226"
          className="mx-auto h-52 w-full max-w-[280px]"
          aria-hidden="true"
        >
          {/* Central Axis Spine */}
          <motion.line
            x1="140"
            animate={{
              y1: exploded ? 16 : 64,
              y2: exploded ? 210 : 162,
              opacity: exploded ? 0.55 : 0.2,
            }}
            x2="140"
            stroke={accent}
            strokeDasharray="4 4"
            transition={spring}
          />

          {activeExp.architectureLayers.map((layer, idx) => {
            // When assembled (docked), slabs lock tightly near y=92..134; when exploded, spread wide y=42..180!
            const targetY = exploded ? 42 + idx * 44 : 88 + idx * 15;
            const isHovered = hoveredLayer === idx;
            const otherHovered = hoveredLayer !== null && hoveredLayer !== idx;
            const slabScale = reduced
              ? 1
              : isHovered
                ? 1.13
                : otherHovered
                  ? 0.89
                  : exploded
                    ? 1
                    : 0.96;

            return (
              <motion.g
                key={`${activeExp.id}-${idx}`}
                onMouseEnter={() => setHoveredLayer(idx)}
                onMouseLeave={() => setHoveredLayer(null)}
                onClick={() => setHoveredLayer((prev) => (prev === idx ? null : idx))}
                className="cursor-pointer"
                animate={{
                  y: targetY,
                  scale: slabScale,
                }}
                transition={spring}
                style={{ transformOrigin: '140px 0px' }}
              >
                {/* Isometric 3D Slab with Thickness */}
                <polygon
                  points="140,-18 228,0 140,18 52,0"
                  fill={isHovered ? '#111c30' : 'rgba(15, 23, 42, 0.94)'}
                  stroke={isHovered || idx === 0 ? accent : 'rgba(148, 163, 184, 0.45)'}
                  strokeWidth={isHovered || idx === 0 ? '2' : '1.3'}
                />
                <polygon
                  points="52,0 140,18 140,24 52,6"
                  fill="#090f1d"
                  stroke={accent}
                  strokeOpacity="0.4"
                  strokeWidth="0.9"
                />
                <polygon
                  points="228,0 140,18 140,24 228,6"
                  fill="#132038"
                  stroke={accent}
                  strokeOpacity="0.55"
                  strokeWidth="0.9"
                />

                <circle cx="140" cy="0" r="3" fill={accent} />

                <motion.text
                  x="140"
                  y="3"
                  textAnchor="middle"
                  fill="#f8fafc"
                  fontSize="7.4"
                  fontFamily="JetBrains Mono"
                  animate={{ opacity: exploded || idx === 0 ? 1 : 0.25 }}
                >
                  0{idx + 1} · {pick(layer).slice(0, 22)}
                </motion.text>
              </motion.g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
