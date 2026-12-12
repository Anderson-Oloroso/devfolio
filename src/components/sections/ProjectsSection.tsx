import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ExternalLink,
  GitCommitHorizontal,
  Layers,
  Radio,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PROFILE_DATA } from '../../data/profile';
import { PROJECTS_DATA } from '../../data/projects';
import type { GitHubSyncState } from '../../hooks/useGitHubSync';
import type { ProjectCategory, ProjectItem } from '../../types/portfolio';
import { ProjectInspectorModal } from './ProjectInspectorModal';
import { ProjectVisualBanner } from './ProjectVisualBanner';

interface ProjectsSectionProps {
  githubSync: GitHubSyncState;
  externalSearchKeyword: string;
  onClearExternalKeyword: () => void;
}

const CATEGORIES: ProjectCategory[] = [
  'all',
  'fullstack',
  'backend',
  'databases',
  'ai_rag',
  'security',
];

export function ProjectsSection({
  githubSync,
  externalSearchKeyword,
  onClearExternalKeyword,
}: ProjectsSectionProps) {
  const { pick, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (externalSearchKeyword) {
      setSelectedCategory('all');
      setSearchQuery(externalSearchKeyword);
    }
  }, [externalSearchKeyword]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS_DATA.filter((project) => {
      const matchesCat =
        selectedCategory === 'all' || project.categories.includes(selectedCategory);
      if (!matchesCat) return false;
      if (!q) return true;

      const haystack = [
        project.repoName,
        project.title.es,
        project.title.en,
        project.tagline.es,
        project.tagline.en,
        project.summary.es,
        project.summary.en,
        ...project.technologies,
        ...(project.sisterRepos?.map((s) => s.label) ?? []),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [searchQuery, selectedCategory]);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    onClearExternalKeyword();
  };

  return (
    <section
      id="projects"
      className="border-t border-[var(--border-hairline)] px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header & Live GitHub Sync Telemetry */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl">
              {t.projects.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--fg-secondary)] sm:text-lg">
              {t.projects.intro}
            </p>
          </div>

          <div className="surface-elevated flex flex-col gap-1.5 self-start rounded-2xl px-4 py-3 text-xs lg:self-auto">
            <div className="flex items-center gap-2 font-semibold text-[var(--accent-primary)]">
              <Radio className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {githubSync.isLive
                  ? t.projects.syncLiveBadge
                  : t.projects.syncSnapshotBadge}
              </span>
            </div>
            <div className="font-mono flex items-center gap-1.5 text-[11px] text-[var(--fg-muted)]">
              <GitCommitHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {t.projects.lastPushLabel}: {githubSync.latestPushedRepo} ({githubSync.latestPushDate})
              </span>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs + Real-Time Search Input */}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label={t.projects.heading}
            className="flex flex-wrap items-center gap-1.5"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative min-h-10 cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? 'text-white'
                      : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--fg-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-category-pill"
                      className="absolute inset-0 -z-10 rounded-xl bg-[var(--accent-primary)]"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  {t.projects.categories[category]}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:max-w-sm">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--fg-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (!e.target.value) onClearExternalKeyword();
              }}
              placeholder={t.projects.searchPlaceholder}
              aria-label={t.projects.searchPlaceholder}
              className="min-h-11 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-2.5 pr-9 pl-10 text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  onClearExternalKeyword();
                }}
                aria-label={t.projects.clearSearch}
                className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[var(--fg-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--fg-primary)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Projects Showcase Grid */}
        {filteredProjects.length === 0 ? (
          <div className="surface-card mt-10 rounded-3xl p-12 text-center">
            <p className="text-base font-medium text-[var(--fg-secondary)]">
              {t.projects.emptyStateTitle}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 min-h-11 cursor-pointer rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-white"
            >
              {t.projects.emptyStateReset}
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => {
                const liveRepo = githubSync.repoMap[project.repoName];
                const pushedDate = liveRepo?.pushedAt || project.pushedAt;

                return (
                  <motion.article
                    layout
                    key={project.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className={`surface-card group flex flex-col justify-between rounded-3xl p-6 transition-colors hover:border-[var(--border-strong)] ${
                      project.featured ? 'md:p-7' : ''
                    }`}
                  >
                    <div>
                      {/* Bespoke Animated Architectural Visual Schematic Banner */}
                      <div className="mb-5">
                        <ProjectVisualBanner project={project} size="card" />
                      </div>

                      {/* Status & Timestamp Header */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          {project.featured && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-primary-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-primary)]">
                              <Sparkles className="h-3 w-3" aria-hidden="true" />
                              <span>{t.projects.featuredTag}</span>
                            </span>
                          )}
                          <span className="font-mono rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] text-[var(--fg-secondary)]">
                            {pick(project.statusLabel)}
                          </span>
                        </div>

                        <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                          {pushedDate}
                        </span>
                      </div>

                      {/* Title & Tagline */}
                      <h3 className="font-display mt-4 text-xl font-bold text-[var(--fg-primary)] transition-colors group-hover:text-[var(--accent-primary)] sm:text-2xl">
                        {pick(project.title)}
                      </h3>
                      <p className="mt-1.5 text-xs font-medium text-[var(--accent-secondary)] sm:text-sm">
                        {pick(project.tagline)}
                      </p>

                      {/* 4-Stage Topology Mini Blueprint */}
                      <div className="mt-4 flex flex-wrap items-center gap-1.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2.5">
                        {project.topologyNodes.map((node, idx) => (
                          <div key={idx} className="flex items-center gap-1.5">
                            <span className="font-mono text-[11px] text-[var(--fg-primary)]">
                              {pick(node)}
                            </span>
                            {idx < project.topologyNodes.length - 1 && (
                              <ArrowRight
                                className="h-3 w-3 shrink-0 text-[var(--accent-primary)]"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                        ))}
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[var(--fg-secondary)]">
                        {pick(project.summary)}
                      </p>
                    </div>

                    {/* Tech Tags & Actions */}
                    <div className="mt-6">
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="font-mono rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/70 px-2.5 py-1 text-[11px] text-[var(--fg-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 6 && (
                          <span className="font-mono rounded-lg border border-[var(--border-hairline)] px-2 py-1 text-[11px] text-[var(--fg-muted)]">
                            +{project.technologies.length - 6}
                          </span>
                        )}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-hairline)] pt-4">
                        <button
                          type="button"
                          onClick={() => setInspectedProject(project)}
                          className="inline-flex min-h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--fg-primary)] transition-colors hover:bg-[var(--accent-primary)] hover:text-white sm:flex-none"
                        >
                          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.projects.inspectArchitecture}</span>
                        </button>

                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[var(--accent-primary)]/50 bg-[var(--accent-primary-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-primary)] transition-colors hover:bg-[var(--accent-primary)] hover:text-white"
                          >
                            <span>{t.projects.openLiveDemo}</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}

                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] px-3.5 py-2 text-xs font-medium text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)]"
                        >
                          <span>{t.projects.viewRepository}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Full GitHub Repositories CTA */}
        <div className="mt-12 flex justify-center">
          <a
            href={`${PROFILE_DATA.contact.githubUrl}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2.5 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-3 text-sm font-semibold text-[var(--fg-primary)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
          >
            <span>{t.projects.viewAllOnGithub}</span>
            <ExternalLink className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
          </a>
        </div>
      </div>

      <ProjectInspectorModal
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
      />
    </section>
  );
}
