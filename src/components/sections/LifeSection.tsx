import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { HOBBIES_DATA } from '../../data/hobbies';
import { KineticSection } from '../ui/KineticSection';
import { SectionHeaderSculpture } from '../ui/SectionHeaderSculpture';

export function LifeSection() {
  const { pick, t } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const selectedHobby =
    selectedIndex !== null ? HOBBIES_DATA[selectedIndex] ?? null : null;

  const goPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + HOBBIES_DATA.length) % HOBBIES_DATA.length,
    );
  }, []);

  const goNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % HOBBIES_DATA.length,
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedIndex(null);
      if (event.key === 'ArrowLeft') goPrev();
      if (event.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, selectedIndex]);

  return (
    <KineticSection id="life">
      <div>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl">
              {t.life.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--fg-secondary)] sm:text-lg">
              {t.life.intro}
            </p>
          </div>
          <div className="lg:col-span-5">
            <SectionHeaderSculpture variant="lotus" />
          </div>
        </div>

        {/* Asymmetric Editorial Photo Bento Grid (8 Verified Personal Interests) */}
        <div className="mt-12 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
          {HOBBIES_DATA.map((hobby, index) => {
            const isHovered = hoveredIdx === index;
            const otherHovered = hoveredIdx !== null && !isHovered;

            return (
              <motion.button
                key={hobby.id}
                type="button"
                onMouseEnter={() => setHoveredIdx(index)}
                onMouseLeave={() => setHoveredIdx(null)}
                initial={{
                  opacity: 0,
                  y: 26,
                  x: index % 2 === 0 ? -20 : 20,
                  scale: 0.86,
                }}
                whileInView={{
                  opacity: otherHovered ? 0.76 : 1,
                  y: 0,
                  x: 0,
                  scale: isHovered ? 1.038 : otherHovered ? 0.96 : 1,
                }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 22,
                }}
                onClick={() => setSelectedIndex(index)}
                className={`group relative cursor-pointer overflow-hidden rounded-3xl border border-[var(--border-hairline)] text-left focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                  isHovered ? 'z-20 border-[var(--accent-primary)] shadow-xl' : 'z-10'
                } ${hobby.spanClass}`}
              >
              <img
                src={hobby.imageUrl}
                alt={`${pick(hobby.title)} — ${pick(hobby.pillar)}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
              />

              <div className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-black/45 text-white opacity-85 backdrop-blur-sm transition-transform duration-200 group-hover:scale-105 group-hover:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </div>

              <div className="absolute right-4 bottom-4 left-4">
                <span className="font-mono inline-block rounded-full border border-white/20 bg-black/50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300 backdrop-blur-sm">
                  {pick(hobby.pillar)}
                </span>
                <h3 className="font-display mt-1.5 text-lg font-bold text-white sm:text-xl">
                  {pick(hobby.title)}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-200/90">
                  {pick(hobby.story)}
                </p>
              </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Story Viewer */}
      <AnimatePresence>
        {selectedHobby && selectedIndex !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="life-lightbox-title"
            className="fixed inset-0 z-[78] flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedIndex(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="surface-card relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono rounded-full bg-[var(--accent-primary-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-primary)]">
                    {pick(selectedHobby.pillar)}
                  </span>
                  <span className="font-mono text-xs text-[var(--fg-muted)]">
                    {t.life.photoCounter} 0{selectedIndex + 1} / 0{HOBBIES_DATA.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label={t.a11y.closeModal}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--bg-elevated)]">
                <img
                  src={selectedHobby.imageUrl}
                  alt={pick(selectedHobby.title)}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6">
                <h3
                  id="life-lightbox-title"
                  className="font-display text-2xl font-bold text-[var(--fg-primary)]"
                >
                  {pick(selectedHobby.title)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
                  {pick(selectedHobby.story)}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--fg-primary)] hover:border-[var(--border-strong)]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>{t.life.prevPhoto}</span>
                  </button>

                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-primary-strong)]"
                  >
                    <span>{t.life.nextPhoto}</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </KineticSection>
  );
}
