import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Boxes, Minimize2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export function ExplodableBrandCore() {
  const { lang } = useLanguage();
  const reduced = Boolean(useReducedMotion());
  const [exploded, setExploded] = useState(false);
  const [autoCycling, setAutoCycling] = useState(true);

  // Subtle autonomous breath: periodically disassembles & reassembles until user takes manual control
  useEffect(() => {
    if (reduced || !autoCycling) return;
    const timer = window.setInterval(() => {
      setExploded((prev) => !prev);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [autoCycling, reduced]);

  const spring = {
    type: 'spring' as const,
    stiffness: 260,
    damping: 22,
  };

  const handleToggle = () => {
    setAutoCycling(false);
    setExploded((prev) => !prev);
  };

  return (
    <div
      onMouseEnter={() => {
        if (!reduced) {
          setAutoCycling(false);
          setExploded(true);
        }
      }}
      onMouseLeave={() => {
        if (!reduced) {
          setExploded(false);
        }
      }}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[#070b14] p-3.5 text-slate-100 select-none"
    >
      {/* Subtle Isometric Drafting Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundSize: '22px 22px',
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.16) 1px, transparent 1px)',
        }}
      />

      {/* Top HUD Bar with Interactive Assemble / Disassemble Button */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="font-mono inline-flex items-center gap-1.5 text-[10px] font-semibold text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span>
            {exploded
              ? lang === 'en'
                ? 'EXPLODED · 4 LAYERS'
                : 'DESPIEZADO · 4 CAPAS'
              : lang === 'en'
                ? 'ASSEMBLED · AEGIS NEXUS'
                : 'ENSAMBLADO · AEGIS NEXUS'}
          </span>
        </span>

        <button
          type="button"
          onClick={handleToggle}
          className="font-mono inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
        >
          {exploded ? (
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
      </div>

      {/* Central Explodable SVG Monolith Stage */}
      <div className="relative z-10 flex flex-1 items-center justify-center">
        <svg
          viewBox="-48 -22 160 108"
          className="h-36 w-full max-w-[300px] sm:h-40"
          aria-hidden="true"
        >
          {/* Ambient Core Halo that Expands when Disassembled */}
          <motion.circle
            cx="32"
            cy="34"
            r="26"
            fill="rgba(16, 185, 129, 0.10)"
            stroke="rgba(56, 189, 248, 0.25)"
            strokeWidth="0.9"
            strokeDasharray="3 3"
            animate={{
              scale: exploded ? 1.45 : 0.72,
              opacity: exploded ? 1 : 0.25,
            }}
            transition={spring}
            style={{ transformOrigin: '32px 34px' }}
          />

          {/* Connector Laser Guides visible when disassembled */}
          <motion.g
            stroke="#38bdf8"
            strokeWidth="0.8"
            strokeDasharray="2 2"
            animate={{ opacity: exploded ? 0.65 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <line x1="6" y1="32" x2="-14" y2="32" />
            <line x1="58" y1="32" x2="78" y2="32" />
            <line x1="32" y1="22" x2="32" y2="4" />
          </motion.g>

          {/* PIECE 1: Left Bastion (Routes Layer) slides out & rotates slightly */}
          <motion.g
            animate={{
              x: exploded ? -18 : 0,
              y: exploded ? 2 : 0,
              scale: exploded ? 0.92 : 1,
            }}
            transition={spring}
            style={{ transformOrigin: '16px 32px' }}
          >
            <path
              d="M 27 8 L 18 8 L 6 20 L 6 44 L 18 56 L 27 56"
              fill="none"
              stroke="#f8fafc"
              strokeWidth="4.8"
              strokeLinecap="butt"
              strokeLinejoin="miter"
            />
            <motion.text
              x="-4"
              y="34"
              textAnchor="end"
              fill="#38bdf8"
              fontSize="6"
              fontFamily="JetBrains Mono"
              animate={{ opacity: exploded ? 1 : 0 }}
            >
              routes
            </motion.text>
          </motion.g>

          {/* PIECE 2: Top Arch Bridge (Controllers Layer) lifts upward & scales */}
          <motion.g
            animate={{
              x: 0,
              y: exploded ? -14 : 0,
              scale: exploded ? 1.06 : 1,
            }}
            transition={spring}
            style={{ transformOrigin: '32px 30px' }}
          >
            <path
              d="M 6 32 L 18 32 M 18 42 L 18 32 L 28 22 L 36 22 L 46 32 L 46 42 M 46 32 L 58 32"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="4.6"
              strokeLinecap="butt"
              strokeLinejoin="miter"
            />
            <motion.text
              x="32"
              y="13"
              textAnchor="middle"
              fill="#e2e8f0"
              fontSize="6"
              fontFamily="JetBrains Mono"
              animate={{ opacity: exploded ? 1 : 0 }}
            >
              controllers
            </motion.text>
          </motion.g>

          {/* PIECE 3: Right Bastion (Repositories Layer) slides right */}
          <motion.g
            animate={{
              x: exploded ? 18 : 0,
              y: exploded ? 2 : 0,
              scale: exploded ? 0.92 : 1,
            }}
            transition={spring}
            style={{ transformOrigin: '48px 32px' }}
          >
            <path
              d="M 37 8 L 46 8 L 58 20 L 58 44 L 46 56 L 37 56"
              fill="none"
              stroke="#f8fafc"
              strokeWidth="4.8"
              strokeLinecap="butt"
              strokeLinejoin="miter"
            />
            <motion.text
              x="68"
              y="34"
              textAnchor="start"
              fill="#f59e0b"
              fontSize="6"
              fontFamily="JetBrains Mono"
              animate={{ opacity: exploded ? 1 : 0 }}
            >
              repos
            </motion.text>
          </motion.g>

          {/* PIECE 4: Central Semantic Vector Core grows large when exploded, compacts when docked */}
          <motion.g
            animate={{
              y: exploded ? 10 : 0,
              scale: exploded ? 1.48 : 1,
            }}
            transition={spring}
            style={{ transformOrigin: '32px 38.5px' }}
          >
            <path
              d="M 32 33 A 5.5 5.5 0 0 1 32 44 A 5.5 5.5 0 0 1 32 33 Z"
              fill="rgba(16, 185, 129, 0.22)"
              stroke="#10b981"
              strokeWidth="4.2"
            />
            <motion.text
              x="32"
              y="55"
              textAnchor="middle"
              fill="#10b981"
              fontSize="5.2"
              fontWeight="700"
              fontFamily="JetBrains Mono"
              animate={{ opacity: exploded ? 1 : 0 }}
            >
              services · vector
            </motion.text>
          </motion.g>
        </svg>
      </div>

      {/* Bottom Hint */}
      <div className="relative z-10 flex items-center justify-between text-[10px] text-slate-400">
        <span className="font-mono">
          {lang === 'en'
            ? 'Hover or click to explode / dock architecture'
            : 'Pasa el cursor o haz clic para desarmar / ensamblar'}
        </span>
        <span className="font-mono text-emerald-400">H · A · O</span>
      </div>
    </div>
  );
}
