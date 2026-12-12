import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Activity, CheckCircle2, Play } from 'lucide-react';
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
  const reduced = useReducedMotion();
  const [activeStep, setActiveStep] = useState<number>(3);
  const [isSimulating, setIsSimulating] = useState(false);

  useEffect(() => {
    setActiveStep(stages.length - 1);
    setIsSimulating(false);
  }, [stages]);

  const triggerTrace = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setActiveStep(0);
    stages.forEach((_, idx) => {
      if (idx === 0) return;
      window.setTimeout(() => {
        setActiveStep(idx);
        if (idx === stages.length - 1) {
          window.setTimeout(() => setIsSimulating(false), 450);
        }
      }, idx * 360);
    });
  };

  return (
    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Activity
            className="h-4 w-4"
            style={{ color: accentColor }}
            aria-hidden="true"
          />
          <span className="text-xs font-semibold text-[var(--fg-primary)]">
            {lang === 'en'
              ? 'Live Layer Circuit & Packet Trace'
              : 'Circuito de Capas y Traza de Paquetes en Vivo'}
          </span>
        </div>

        <button
          type="button"
          onClick={triggerTrace}
          className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-transform active:scale-95"
        >
          <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
          <span>
            {isSimulating
              ? lang === 'en'
                ? 'Tracing Request…'
                : 'Trazando Petición…'
              : lang === 'en'
                ? 'Simulate Request'
                : 'Simular Petición'}
          </span>
        </button>
      </div>

      {/* Animated Visual Nodes & Connecting Conduits */}
      <div className="relative mt-5 grid grid-cols-1 gap-3 sm:grid-cols-4">
        {stages.map((stage, idx) => {
          const reached = idx <= activeStep;
          const isCurrent = isSimulating && idx === activeStep;
          return (
            <motion.div
              key={`${stage}-${idx}`}
              animate={
                isCurrent && !reduced
                  ? { scale: [1, 1.04, 1] }
                  : { scale: 1 }
              }
              transition={{ duration: 0.3 }}
              className={`relative flex flex-col justify-between rounded-xl border p-3 transition-colors duration-300 ${
                reached
                  ? 'border-[var(--accent-primary)]/60 bg-[var(--bg-surface)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]/45 opacity-60'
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

              <p className="font-mono mt-2 text-xs font-semibold leading-snug text-[var(--fg-primary)]">
                {stage}
              </p>

              {/* Animated Progress Beam underneath each stage */}
              <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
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
      </div>
    </div>
  );
}
