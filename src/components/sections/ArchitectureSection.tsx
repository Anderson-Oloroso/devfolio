import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Compass, Layers, Terminal } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { STACK_DOMAINS, TECH_SKILLS } from '../../data/stack';
import type { StackDomainId } from '../../types/portfolio';

interface ArchitectureSectionProps {
  onSelectProofFilter: (keyword: string) => void;
}

export function ArchitectureSection({ onSelectProofFilter }: ArchitectureSectionProps) {
  const { pick, t } = useLanguage();
  const [activeDomainId, setActiveDomainId] = useState<StackDomainId>('backend');

  const activeDomain =
    STACK_DOMAINS.find((d) => d.id === activeDomainId) ?? STACK_DOMAINS[0];
  const domainSkills = TECH_SKILLS.filter((skill) => skill.domain === activeDomain.id);
  const pipelineStages = pick(activeDomain.pipelineFormula)
    .split('→')
    .map((s) => s.trim());

  const handleProofClick = (keyword: string) => {
    onSelectProofFilter(keyword);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="architecture"
      className="border-t border-[var(--border-hairline)] px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl">
            {t.architecture.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--fg-secondary)] sm:text-lg">
            {t.architecture.intro}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 5 Columns: Interactive 4-Layer Domain Selector + Pipeline Flow */}
          <div className="flex flex-col gap-3 lg:col-span-5">
            {STACK_DOMAINS.map((domain) => {
              const isSelected = domain.id === activeDomain.id;
              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => setActiveDomainId(domain.id)}
                  aria-pressed={isSelected}
                  className={`relative cursor-pointer rounded-2xl border p-5 text-left transition-all duration-200 ${
                    isSelected
                      ? 'border-[var(--accent-primary)] bg-[var(--bg-surface)] shadow-md'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]/60 hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[var(--fg-primary)]">
                        {pick(domain.title)}
                      </h3>
                      <p className="font-mono mt-1 text-xs text-[var(--fg-muted)]">
                        {pick(domain.subtitle)}
                      </p>
                    </div>
                    <span
                      className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]"
                      style={{ color: domain.accentColor }}
                    >
                      <Layers className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  {isSelected && (
                    <motion.p
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22 }}
                      className="mt-3 text-sm leading-relaxed text-[var(--fg-secondary)]"
                    >
                      {pick(domain.description)}
                    </motion.p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right 7 Columns: Active Pipeline Diagram + Verified Tooling Cards */}
          <div className="lg:col-span-7">
            <div className="surface-card rounded-3xl p-5 sm:p-7">
              {/* Visual Execution Pipeline Bar */}
              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--fg-secondary)]">
                    <Terminal
                      className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <span>{t.architecture.pipelineLabel}</span>
                  </span>
                  <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                    Spec-First · Anderson-Oloroso
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {pipelineStages.map((stage, idx) => (
                    <div key={stage} className="flex items-center gap-2">
                      <span className="font-mono rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--fg-primary)]">
                        {stage}
                      </span>
                      {idx < pipelineStages.length - 1 && (
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-4 text-xs text-[var(--fg-muted)]">
                {t.architecture.activeLayerHint}
              </p>

              {/* Active Domain Skills Matrix */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDomain.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2"
                >
                  {domainSkills.map((skill) => {
                    const isExploring = skill.status === 'exploring';
                    return (
                      <article
                        key={skill.id}
                        className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/70 p-4 transition-colors hover:border-[var(--border-strong)]"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-display text-base font-bold text-[var(--fg-primary)]">
                              {skill.name}
                            </h4>
                            <span
                              className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                                isExploring
                                  ? 'bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]'
                                  : 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                              }`}
                            >
                              {isExploring ? (
                                <Compass className="h-3 w-3" aria-hidden="true" />
                              ) : (
                                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                              )}
                              <span>
                                {isExploring
                                  ? t.architecture.exploringBadge
                                  : t.architecture.consolidatedBadge}
                              </span>
                            </span>
                          </div>

                          <p className="mt-2 text-xs leading-relaxed text-[var(--fg-secondary)]">
                            {pick(skill.roleNote)}
                          </p>
                        </div>

                        <div className="mt-3.5 border-t border-[var(--border-hairline)] pt-2.5">
                          <span className="text-[11px] font-medium text-[var(--fg-muted)]">
                            {t.architecture.proofReposLabel}
                          </span>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {skill.proofRepos.map((repo) => (
                              <button
                                key={repo}
                                type="button"
                                onClick={() => handleProofClick(repo)}
                                className="font-mono cursor-pointer rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] text-[var(--fg-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                              >
                                {repo}
                              </button>
                            ))}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
