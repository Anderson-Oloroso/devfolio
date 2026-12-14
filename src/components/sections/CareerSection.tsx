import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Briefcase,
  CheckCircle2,
  Download,
  GraduationCap,
  Layers,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  ADAPTIVE_SKILLS,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
} from '../../data/career';
import { PROFILE_DATA } from '../../data/profile';
import { KineticSection } from '../ui/KineticSection';
import { SectionHeaderSculpture } from '../ui/SectionHeaderSculpture';
import { IsometricStackPreview } from './IsometricStackPreview';

export function CareerSection() {
  const { pick, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience');
  const [selectedExpId, setSelectedExpId] = useState<string>(
    EXPERIENCE_DATA[0]?.id ?? 'softplus-oms',
  );

  return (
    <KineticSection id="career">
      <div>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl">
                {t.career.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--fg-secondary)] sm:text-lg">
                {t.career.intro}
              </p>
            </div>

            {/* Interactive Tab Switcher (Experience vs Intensive Education) */}
            <div
              role="tablist"
              aria-label={t.career.heading}
              className="inline-flex self-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5"
            >
              {(
                [
                  { id: 'experience', label: t.career.experienceTab, icon: Briefcase },
                  { id: 'education', label: t.career.educationTab, icon: GraduationCap },
                ] as const
              ).map((tab) => {
                const selected = activeTab === tab.id;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      selected
                        ? 'text-white'
                        : 'text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="career-tab-pill"
                        className="absolute inset-0 -z-10 rounded-xl bg-[var(--accent-primary)]"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <SectionHeaderSculpture variant="gyroscope" />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 8 Columns: Active Experience or Education Timeline */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {activeTab === 'experience' ? (
                <motion.div
                  key="experience-panel"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  {EXPERIENCE_DATA.map((exp) => {
                    const isFocused = exp.id === selectedExpId;
                    return (
                      <motion.article
                        key={exp.id}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        onMouseEnter={() => setSelectedExpId(exp.id)}
                        onClick={() => setSelectedExpId(exp.id)}
                        className={`surface-card cursor-pointer rounded-3xl p-6 transition-colors sm:p-7 ${
                          isFocused
                            ? 'border-[var(--accent-primary)]/60'
                            : 'hover:border-[var(--border-strong)]'
                        }`}
                      >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono rounded-full bg-[var(--accent-primary-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-primary)]">
                          {pick(exp.badge)}
                        </span>
                        <span className="font-mono text-xs text-[var(--fg-muted)]">
                          {pick(exp.period)}
                        </span>
                      </div>

                      <h3 className="font-display mt-3.5 text-xl font-bold text-[var(--fg-primary)] sm:text-2xl">
                        {pick(exp.role)}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-[var(--accent-secondary)]">
                        {exp.organization}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
                        {pick(exp.summary)}
                      </p>

                      <ul className="mt-4 space-y-2.5">
                        {exp.highlights.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm text-[var(--fg-secondary)]"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                              aria-hidden="true"
                            />
                            <span>{pick(item)}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Responsibility Layers */}
                      <div className="mt-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--fg-primary)]">
                          <Layers
                            className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                            aria-hidden="true"
                          />
                          <span>{t.career.layersLabel}</span>
                        </span>
                        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {exp.architectureLayers.map((layer, idx) => (
                            <div
                              key={idx}
                              className="font-mono flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-xs text-[var(--fg-primary)]"
                            >
                              <span className="text-[var(--accent-primary)]">
                                0{idx + 1}.
                              </span>
                              <span>{pick(layer)}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {exp.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="font-mono rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/60 px-2.5 py-1 text-[11px] text-[var(--fg-secondary)]"
                          >
                            {pick(tech)}
                          </span>
                        ))}
                      </div>
                      </motion.article>
                    );
                  })}
                </motion.div>
              ) : (
                <motion.div
                  key="education-panel"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  {EDUCATION_DATA.map((edu) => {
                    return (
                      <motion.article
                        key={edu.id}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="surface-card rounded-3xl p-6 sm:p-7"
                      >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-[var(--accent-primary)]">
                          {edu.institution}
                        </span>
                        <span className="font-mono text-xs text-[var(--fg-muted)]">
                          {pick(edu.period)}
                        </span>
                      </div>

                      <h3 className="font-display mt-2 text-xl font-bold text-[var(--fg-primary)] sm:text-2xl">
                        {pick(edu.degree)}
                      </h3>

                      {edu.hoursBreakdown && (
                        <p className="font-mono mt-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--accent-secondary)]">
                          {pick(edu.hoursBreakdown)}
                        </p>
                      )}

                      <p className="mt-3.5 text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
                        {pick(edu.summary)}
                      </p>

                      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {edu.focusAreas.map((area, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/70 px-3 py-2 text-xs font-medium text-[var(--fg-primary)]"
                          >
                            <CheckCircle2
                              className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]"
                              aria-hidden="true"
                            />
                            <span>{pick(area)}</span>
                          </div>
                        ))}
                      </div>
                      </motion.article>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right 4 Columns: 3D Isometric Layer Inspector, Adaptive Skills & Direct Resume Download */}
          <aside className="space-y-6 lg:col-span-4">
            <IsometricStackPreview
              experiences={EXPERIENCE_DATA}
              selectedId={selectedExpId}
              onSelect={setSelectedExpId}
            />

            {/* Adaptive Capabilities */}
            <div className="surface-card rounded-3xl p-6">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-[var(--fg-primary)]">
                  {t.career.adaptiveHeading}
                </h3>
              </div>
              <ul className="mt-4 space-y-3">
                {ADAPTIVE_SKILLS.map((skill, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--fg-secondary)]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <span>{pick(skill)}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Official PDF Callout */}
            <div className="surface-card rounded-3xl p-6">
              <h3 className="font-display text-lg font-bold text-[var(--fg-primary)]">
                {t.career.cvCalloutTitle}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--fg-secondary)]">
                {t.career.cvCalloutBody}
              </p>
              <a
                href={PROFILE_DATA.contact.cvUrl}
                download
                className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-primary-strong)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.career.cvCalloutAction}</span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </KineticSection>
  );
}
