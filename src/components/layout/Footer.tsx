import { ArrowUp } from 'lucide-react';
import { BrandLogo } from '../brand/BrandLogo';
import { useLanguage } from '../../context/LanguageContext';
import { PROFILE_DATA } from '../../data/profile';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative z-10 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 px-4 py-10 backdrop-blur-md sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-2">
          <BrandLogo
            variant="lockup"
            size={28}
            animated={false}
            className="text-[var(--fg-primary)]"
          />
          <p className="text-xs text-[var(--fg-secondary)]">{t.footer.craftedBy}</p>
          <p className="font-mono text-xs text-[var(--fg-muted)]">{t.footer.rights}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[var(--fg-secondary)]">
          <a
            href={PROFILE_DATA.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--accent-primary)]"
          >
            GitHub
          </a>
          <a
            href={PROFILE_DATA.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--accent-primary)]"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE_DATA.studioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--accent-primary)]"
          >
            Lotus Neo
          </a>
          <a
            href="#home"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-[var(--fg-primary)] transition-colors hover:border-[var(--accent-primary)]"
          >
            <ArrowUp className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
            <span>{t.footer.backToTop}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
