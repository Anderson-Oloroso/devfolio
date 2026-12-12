import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Activity, Boxes, CheckCircle2, Minimize2, Play } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface LivePipelineVisualizerProps {
  stages: string[];
  accentColor: string;
}

const STAGE_LATENCIES = ['0.8 ms', '2.4 ms', '6.1 ms', '11.3 ms'];

export function LivePipelineVisualizer({
  stages,
  accentColor,
}: LivePipelineVisualizerProps) {
  const { lang } = useLanguage();
  const reduced = Boolean(useReducedMotion());
  const [activeStep, setActiveStep] = useState<number>(stages.length - 1);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [exploded, setExploded] = useState<boolean>(false);
  const [isSimulating, setIsSimulating] = useState(false);

  useEffect(() => {
    setActiveStep(stages.length - 1);
    setIsSimulating(false);
    setFocusedIndex(null);
  }, [stages]);

  const triggerTrace = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setExploded(true);
    setActiveStep(0);
    setFocusedIndex(0);

    stages.forEach((_, idx) => {
      if (idx === 0) return;
      window.setTimeout(() => {
        setActiveStep(idx);
        setFocusedIndex(idx);
        if (idx === stages.length - 1) {
          window.setTimeout(() => {
            setIsSimulating(false);
            setFocusedIndex(null);
            setExploded(false);
          }, 550);
        }
      }, idx * 420);
    });
  };

  const spring = {
    type: 'spring' as const,
    stiffness: 280,
    damping: 23,
  };

  return (
    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          <Activity
            className="h-4 w-4"
            style={{ color: accentColor }}
            aria-hidden="true"
          />
          <span className="text-xs font-semibold text-[var(--fg-primary)]">
            {lang === 'en'
              ? 'Modular Pipeline (Assemble & Scale)'
              : 'Pipeline Modular (Armar, Desarmar y Escalar)'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setExploded((prev) => !prev)}
            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--fg-primary)] transition-colors hover:border-[var(--accent-primary)]"
          >
            {exploded ? (
              <>
                <Minimize2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>{lang === 'en' ? 'Assemble' : 'Armar'}</span>
              </>
            ) : (
              <>
                <Boxes className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                <span>{lang === 'en' ? 'Disassemble' : 'Desarmar'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={triggerTrace}
            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-transform active:scale-95"
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>
              {isSimulating
                ? lang === 'en'
                  ? 'Assembling Trace…'
                  : 'Trazando Capas…'
                : lang === 'en'
                  ? 'Simulate Request'
                  : 'Simular Petición'}
            </span>
          </button>
        </div>
      </div>

      {/* Modular Stages: Physically separate/explode or lock/dock together + Focus-Lens Scaling */}
      <motion.div
        layout
        className={`relative mt-5 grid grid-cols-1 transition-all sm:grid-cols-4 ${
          exploded ? 'gap-4 py-2' : 'gap-0.5'
        }`}
      >
        {stages.map((stage, idx) => {
          const reached = idx <= activeStep;
          const isFocused = focusedIndex === idx;
          const hasOtherFocused = focusedIndex !== null && focusedIndex !== idx;

          // Grow focused stage, shrink neighboring stages; explode offsets vertically/rotationally
          const targetScale = reduced
            ? 1
            : isFocused
              ? 1.09
              : hasOtherFocused
                ? 0.92
                : exploded
                  ? 1.02
                  : 1;

          const targetY = reduced
            ? 0
            : exploded
              ? idx % 2 === 0
                ? -6
                : 6
              : 0;

          return (
            <motion.div
              layout
              key={`${stage}-${idx}`}
              onMouseEnter={() => setFocusedIndex(idx)}
              onMouseLeave={() => {
                if (!isSimulating) setFocusedIndex(null);
              }}
              onClick={() => setFocusedIndex((prev) => (prev === idx ? null : idx))}
              animate={{
                scale: targetScale,
                y: targetY,
                zIndex: isFocused ? 20 : 1,
              }}
              transition={spring}
              className={`relative flex cursor-pointer flex-col justify-between border p-3.5 transition-colors ${
                exploded ? 'rounded-2xl shadow-md' : 'first:rounded-l-2xl last:rounded-r-2xl'
              } ${
                isFocused
                  ? 'border-[var(--accent-primary)] bg-[var(--bg-surface)]'
                  : reached
                    ? 'border-[var(--accent-primary)]/45 bg-[var(--bg-surface)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]/50 opacity-65'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold text-[var(--accent-primary)]">
                  0{idx + 1}
                </span>
                <span className="font-mono inline-flex items-center gap-1 text-[10px] text-[var(--fg-muted)]">
                  {STAGE_LATENCIES[idx] ?? '14.0 ms'}
                  {reached && (
                    <CheckCircle2
                      className="h-3 w-3 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                  )}
                </span>
              </div>

              <p className="font-mono mt-2.5 text-xs font-semibold leading-snug text-[var(--fg-primary)]">
                {stage}
              </p>

              <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: accentColor }}
                  initial={{ width: '0%' }}
                  animate={{ width: reached ? '100%' : '0%' }}
                  transition={{ duration: 0.32, ease: 'easeOut' }}
                />
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
