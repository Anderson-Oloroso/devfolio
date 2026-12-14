import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MapPin,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PROFILE_DATA } from '../../data/profile';
import { KineticSection } from '../ui/KineticSection';
import { SectionHeaderSculpture } from '../ui/SectionHeaderSculpture';

export function ContactSection() {
  const { pick, t } = useLanguage();
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const handleCopy = (email: string) => {
    void navigator.clipboard?.writeText(email);
    setCopiedEmail(email);
    window.setTimeout(() => {
      setCopiedEmail((current) => (current === email ? null : current));
    }, 2200);
  };

  return (
    <KineticSection id="contact">
      <div>
        <div className="surface-card overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left 6 Columns: Narrative, Philosophy & Direct Email Actions */}
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl">
                {t.contact.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--fg-secondary)] sm:text-lg">
                {t.contact.intro}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
                {pick(PROFILE_DATA.philosophy)}
              </p>

              {/* Direct Email Tiles with One-Click Copy + Mailto */}
              <div className="mt-7 space-y-3">
                {[
                  {
                    label: t.contact.primaryEmailLabel,
                    email: PROFILE_DATA.contact.email,
                  },
                  {
                    label: t.contact.studioEmailLabel,
                    email: PROFILE_DATA.contact.studioEmail,
                  },
                ].map((entry) => {
                  const isCopied = copiedEmail === entry.email;
                  return (
                    <div
                      key={entry.email}
                      className="flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <span className="text-xs font-medium text-[var(--fg-muted)]">
                          {entry.label}
                        </span>
                        <p className="font-mono mt-0.5 text-sm font-semibold text-[var(--fg-primary)]">
                          {entry.email}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopy(entry.email)}
                          className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--fg-primary)] transition-colors hover:border-[var(--accent-primary)]"
                        >
                          {isCopied ? (
                            <>
                              <Check
                                className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                                aria-hidden="true"
                              />
                              <span>{t.contact.copiedEmail}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{t.contact.copyEmail}</span>
                            </>
                          )}
                        </button>

                        <a
                          href={`mailto:${entry.email}`}
                          aria-label={`${t.contact.sendEmail}: ${entry.email}`}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-primary)] text-white transition-colors hover:bg-[var(--accent-primary-strong)]"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right 6 Columns: Nexus Signal Sculpture + Verified Channels Grid */}
            <div className="flex flex-col gap-4 lg:col-span-6">
              <SectionHeaderSculpture variant="nexus" />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <a
                href={PROFILE_DATA.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[var(--fg-muted)]">
                    {t.contact.githubCardLabel}
                  </span>
                  <ExternalLink className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                </div>
                <div className="mt-6">
                  <p className="font-display text-lg font-bold text-[var(--fg-primary)]">
                    GitHub
                  </p>
                  <p className="font-mono mt-0.5 text-xs text-[var(--fg-secondary)]">
                    @{PROFILE_DATA.handle}
                  </p>
                </div>
              </a>

              <a
                href={PROFILE_DATA.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 transition-all hover:-translate-y-0.5 hover:border-[var(--accent-secondary)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[var(--fg-muted)]">
                    {t.contact.linkedinCardLabel}
                  </span>
                  <ExternalLink
                    className="h-4 w-4 text-[var(--accent-secondary)]"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-6">
                  <p className="font-display text-lg font-bold text-[var(--fg-primary)]">
                    LinkedIn
                  </p>
                  <p className="font-mono mt-0.5 text-xs text-[var(--fg-secondary)]">
                    /in/Anderson-oloroso
                  </p>
                </div>
              </a>

              <a
                href={PROFILE_DATA.studioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[var(--fg-muted)]">
                    {t.contact.lotusNeoCardLabel}
                  </span>
                  <ExternalLink className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                </div>
                <div className="mt-6">
                  <p className="font-display text-lg font-bold text-[var(--fg-primary)]">
                    {PROFILE_DATA.studioBrand}
                  </p>
                  <p className="font-mono mt-0.5 text-xs text-[var(--fg-secondary)]">
                    lotusneo.dev
                  </p>
                </div>
              </a>

              <a
                href={PROFILE_DATA.contact.cvUrl}
                download
                className="flex flex-col justify-between rounded-2xl border border-[var(--accent-primary)]/45 bg-[var(--accent-primary-soft)] p-5 transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[var(--accent-primary)]">
                    {t.contact.cvCardLabel}
                  </span>
                  <Download className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                </div>
                <div className="mt-6">
                  <p className="font-display text-lg font-bold text-[var(--fg-primary)]">
                    {t.contact.cvCardAction}
                  </p>
                  <p className="font-mono mt-0.5 text-xs text-[var(--fg-secondary)]">
                    PDF · ES / EN C1
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 sm:col-span-2">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-surface)] text-[var(--accent-primary)]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-xs font-medium text-[var(--fg-muted)]">
                    {t.contact.locationLabel}
                  </span>
                  <p className="text-sm font-semibold text-[var(--fg-primary)]">
                    {pick(PROFILE_DATA.locationDetail)}
                  </p>
                </div>
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </KineticSection>
  );
}
