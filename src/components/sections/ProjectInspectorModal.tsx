import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Layers,
  X,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { ProjectItem } from '../../types/portfolio';
import { ProjectVisualBanner } from './ProjectVisualBanner';

interface ProjectInspectorModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectInspectorModal({
  project,
  onClose,
}: ProjectInspectorModalProps) {
  const { pick, t } = useLanguage();

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, project]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[75] flex items-center justify-center p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="surface-card relative z-10 flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] px-6 py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1 text-xs font-medium text-[var(--accent-primary)]">
                    {pick(project.statusLabel)}
                  </span>
                  <span className="font-mono text-xs text-[var(--fg-muted)]">
                    {project.repoName}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display mt-2 text-xl font-bold text-[var(--fg-primary)] sm:text-2xl"
                >
                  {pick(project.title)}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.a11y.closeModal}
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="space-y-6 overflow-y-auto px-6 py-6">
              <ProjectVisualBanner project={project} size="modal" />

              {project.isSpecPhase && (
                <div className="flex items-start gap-3 rounded-2xl border border-[var(--accent-tertiary)]/40 bg-[var(--accent-tertiary)]/10 p-4 text-xs leading-relaxed text-[var(--fg-primary)]">
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-tertiary)]"
                    aria-hidden="true"
                  />
                  <p>{t.projects.modal.specNotice}</p>
                </div>
              )}

              <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
                {pick(project.summary)}
              </p>

              {/* 4-Stage Layer Topology Pipeline */}
              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--fg-primary)]">
                  <Layers className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>{t.projects.modal.topologyHeading}</span>
                </span>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {project.topologyNodes.map((node, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <span className="font-mono rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-[var(--fg-primary)]">
                        {pick(node)}
                      </span>
                      {index < project.topologyNodes.length - 1 && (
                        <ArrowRight
                          className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Internal Architecture Narrative */}
              <div>
                <h4 className="font-display text-base font-bold text-[var(--fg-primary)]">
                  {t.projects.modal.architectureHeading}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--fg-secondary)]">
                  {pick(project.architecture)}
                </p>
              </div>

              {/* Verified Highlights */}
              <div>
                <h4 className="font-display text-base font-bold text-[var(--fg-primary)]">
                  {t.projects.modal.highlightsHeading}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((item, idx) => (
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
              </div>

              {/* Optional Verified Architecture Diagram */}
              {project.diagramUrl && (
                <div>
                  <h4 className="font-display text-base font-bold text-[var(--fg-primary)]">
                    {t.projects.modal.diagramHeading}
                  </h4>
                  <div className="mt-3 overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-2">
                    <img
                      src={project.diagramUrl}
                      alt={`${pick(project.title)} — Architecture Diagram`}
                      loading="lazy"
                      className="max-h-80 w-full rounded-xl object-contain"
                    />
                  </div>
                </div>
              )}

              {/* Live Endpoints & Sister Repositories */}
              {(project.liveEndpoints?.length || project.sisterRepos?.length) && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {project.liveEndpoints && project.liveEndpoints.length > 0 && (
                    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
                      <h4 className="text-xs font-semibold text-[var(--fg-primary)]">
                        {t.projects.modal.liveEndpointsHeading}
                      </h4>
                      <div className="mt-2.5 flex flex-col gap-2">
                        {project.liveEndpoints.map((ep) => (
                          <a
                            key={ep.url}
                            href={ep.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--accent-primary)] transition-colors hover:border-[var(--accent-primary)]"
                          >
                            <span>{pick(ep.label)}</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.sisterRepos && project.sisterRepos.length > 0 && (
                    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
                      <h4 className="text-xs font-semibold text-[var(--fg-primary)]">
                        {t.projects.modal.sisterReposHeading}
                      </h4>
                      <div className="mt-2.5 flex flex-col gap-2">
                        {project.sisterRepos.map((sr) => (
                          <a
                            key={sr.url}
                            href={sr.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono inline-flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-xs text-[var(--fg-secondary)] transition-colors hover:border-[var(--accent-secondary)] hover:text-[var(--fg-primary)]"
                          >
                            <span className="inline-flex items-center gap-1.5">
                              <GitBranch className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                              {sr.label}
                            </span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Verified Tech Stack */}
              <div>
                <h4 className="font-display text-base font-bold text-[var(--fg-primary)]">
                  {t.projects.modal.stackHeading}
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1 text-xs text-[var(--fg-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-6 py-4">
              <button
                type="button"
                onClick={onClose}
                className="min-h-11 cursor-pointer rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
              >
                {t.projects.modal.close}
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--accent-primary)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-semibold text-[var(--accent-primary)] transition-colors hover:bg-[var(--accent-primary-soft)]"
                  >
                    <span>{t.projects.openLiveDemo}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-primary-strong)]"
                >
                  <span>{t.projects.modal.openGithub}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
