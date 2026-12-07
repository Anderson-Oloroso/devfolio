import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowDownRight,
  Clock,
  Command,
  Download,
  ExternalLink,
  Globe2,
  MapPin,
} from 'lucide-react';
import { BrandLogo } from '../brand/BrandLogo';
import { VectorTopologyCanvas } from '../canvas/VectorTopologyCanvas';
import { useLanguage } from '../../context/LanguageContext';
import { PROFILE_DATA } from '../../data/profile';
import type { GitHubSyncState } from '../../hooks/useGitHubSync';

interface HeroSectionProps {
  githubSync: GitHubSyncState;
  onOpenCommandPalette: () => void;
}

function formatGuatemalaTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: PROFILE_DATA.timezone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return 'UTC-6';
  }
}

export function HeroSection({ githubSync, onOpenCommandPalette }: HeroSectionProps) {
  const { pick, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [localTime, setLocalTime] = useState<string>(formatGuatemalaTime);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setLocalTime(formatGuatemalaTime());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const reveal = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: {
            delay,
            duration: 0.65,
            ease: [0.16, 1, 0.3, 1] as const,
          },
        };

  return (
    <section
      id="home"
      className="relative overflow-hidden px-4 pt-6 pb-16 sm:px-6 sm:pt-10 sm:pb-24"
    >
      {/* Subtle Architectural Radial Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 -z-10 h-[520px] w-[920px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 38% 35%, var(--accent-primary-soft), var(--accent-secondary-soft) 52%, transparent 76%)',
        }}
      />

      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 Columns: Identity, Narrative, Primary Actions */}
          <div className="lg:col-span-7">
            <motion.div
              {...reveal(0.04)}
              className="mb-6 flex flex-wrap items-center gap-2.5 text-xs font-medium text-[var(--fg-secondary)]"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>{t.hero.locationTag}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5">
                <Globe2 className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                <span>{t.hero.bilingualTag}</span>
              </span>

              <span className="font-mono inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[var(--fg-muted)]">
                <Clock className="h-3.5 w-3.5 text-[var(--accent-tertiary)]" aria-hidden="true" />
                <span>{localTime}</span>
              </span>
            </motion.div>

            <motion.div {...reveal(0.1)}>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-[var(--fg-primary)] sm:text-5xl lg:text-[3.55rem] lg:leading-[1.06]">
                {PROFILE_DATA.fullName}
              </h1>
              <p className="mt-3 text-base font-semibold text-[var(--accent-primary)] sm:text-lg">
                {pick(PROFILE_DATA.role)}
              </p>
            </motion.div>

            <motion.p
              {...reveal(0.18)}
              className="font-display mt-5 max-w-[38ch] text-xl font-semibold leading-snug text-[var(--fg-primary)] sm:text-2xl"
            >
              {pick(PROFILE_DATA.headline)}
            </motion.p>

            <motion.p
              {...reveal(0.24)}
              className="mt-4 max-w-[66ch] text-base leading-relaxed text-[var(--fg-secondary)] sm:text-[1.05rem]"
            >
              {pick(PROFILE_DATA.summary)}
            </motion.p>

            {/* Primary & Direct Action Strip */}
            <motion.div
              {...reveal(0.32)}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-primary-strong)]"
              >
                <span>{t.hero.exploreWork}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE_DATA.contact.cvUrl}
                download
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--fg-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
              >
                <Download className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>{t.hero.downloadCv}</span>
              </a>

              <button
                type="button"
                onClick={onOpenCommandPalette}
                className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-3 text-sm font-medium text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)]"
              >
                <Command className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                <span>{t.hero.openCommand}</span>
              </button>
            </motion.div>

            {/* Verified External Profiles Bar */}
            <motion.div
              {...reveal(0.38)}
              className="mt-6 flex flex-wrap items-center gap-5 text-sm font-medium text-[var(--fg-secondary)]"
            >
              <a
                href={PROFILE_DATA.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-primary)]"
              >
                <span>GitHub (@{PROFILE_DATA.handle})</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE_DATA.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-primary)]"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE_DATA.studioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-primary)]"
              >
                <span>
                  {PROFILE_DATA.studioBrand} ({t.hero.studioCredit})
                </span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Right 5 Columns: Editorial Portrait + Interactive Vector Topology Stage */}
          <motion.div {...reveal(0.16)} className="lg:col-span-5">
            <div className="surface-card relative overflow-hidden rounded-3xl p-4 sm:p-5">
              {/* Background Interactive Topology Canvas Layer */}
              <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] sm:h-52">
                <VectorTopologyCanvas />
                <div className="pointer-events-none absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-[var(--fg-muted)]">
                  <span className="font-mono truncate">{t.hero.interactiveHint}</span>
                </div>
              </div>

              {/* Editorial Portrait & Bespoke Monogram Signature Card */}
              <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] sm:h-36 sm:w-36">
                  <img
                    src={PROFILE_DATA.portraitUrl}
                    alt={t.hero.portraitAlt}
                    width={288}
                    height={288}
                    fetchPriority="high"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-3">
                  <div className="flex items-center justify-between">
                    <BrandLogo
                      variant="lockup"
                      size={26}
                      className="max-w-[200px] text-[var(--fg-primary)]"
                    />
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--fg-secondary)]">
                    {pick(PROFILE_DATA.about).slice(0, 170)}…
                  </p>

                  <div className="font-mono rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-2 text-[11px] text-[var(--accent-primary)]">
                    routes → controllers → services → repositories
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Architectural Telemetry Strip (100% Verified Facts) */}
        <motion.div
          {...reveal(0.44)}
          className="surface-card mt-10 grid grid-cols-2 gap-4 rounded-2xl p-4 sm:grid-cols-4 sm:p-6"
        >
          <div className="border-r-0 border-[var(--border-hairline)] pr-2 sm:border-r">
            <p className="font-display tabular-nums text-2xl font-extrabold text-[var(--fg-primary)] sm:text-3xl">
              {githubSync.totalPublicRepos}
            </p>
            <p className="mt-1 text-xs font-medium text-[var(--fg-muted)]">
              {t.hero.publicReposLabel}
            </p>
          </div>

          <div className="border-r-0 border-[var(--border-hairline)] pr-2 sm:border-r">
            <p className="font-display tabular-nums text-2xl font-extrabold text-[var(--accent-primary)] sm:text-3xl">
              {githubSync.ownPublicRepos}
            </p>
            <p className="mt-1 text-xs font-medium text-[var(--fg-muted)]">
              {t.hero.ownReposLabel}
            </p>
          </div>

          <div className="border-r-0 border-[var(--border-hairline)] pr-2 sm:border-r">
            <p className="font-display tabular-nums text-2xl font-extrabold text-[var(--fg-primary)] sm:text-3xl">
              2,100 h
            </p>
            <p className="mt-1 text-xs font-medium text-[var(--fg-muted)]">
              {t.hero.intensiveHoursLabel}
            </p>
          </div>

          <div>
            <p className="font-display tabular-nums text-2xl font-extrabold text-[var(--accent-secondary)] sm:text-3xl">
              {PROFILE_DATA.languages.englishLevel}
            </p>
            <p className="mt-1 text-xs font-medium text-[var(--fg-muted)]">
              {t.hero.englishLevelLabel}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
