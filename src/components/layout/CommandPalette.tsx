import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Compass,
  Copy,
  Download,
  ExternalLink,
  Globe,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { PROFILE_DATA } from '../../data/profile';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  icon: typeof Compass;
  onSelect: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const { lang, setLang, t } = useLanguage();
  const { theme, setTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (open) {
          onClose();
        }
      } else if (event.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, open]);

  useEffect(() => {
    if (open) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const jumpTo = (hash: string) => {
    onClose();
    const el = document.getElementById(hash);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const commands = useMemo<CommandItem[]>(
    () => [
      {
        id: 'nav-home',
        group: t.commandPalette.groupNavigation,
        label: t.nav.home,
        icon: Compass,
        onSelect: () => jumpTo('home'),
      },
      {
        id: 'nav-architecture',
        group: t.commandPalette.groupNavigation,
        label: t.nav.architecture,
        icon: Compass,
        onSelect: () => jumpTo('architecture'),
      },
      {
        id: 'nav-projects',
        group: t.commandPalette.groupNavigation,
        label: t.nav.projects,
        icon: Compass,
        onSelect: () => jumpTo('projects'),
      },
      {
        id: 'nav-career',
        group: t.commandPalette.groupNavigation,
        label: t.nav.career,
        icon: Compass,
        onSelect: () => jumpTo('career'),
      },
      {
        id: 'nav-life',
        group: t.commandPalette.groupNavigation,
        label: t.nav.life,
        icon: Compass,
        onSelect: () => jumpTo('life'),
      },
      {
        id: 'nav-contact',
        group: t.commandPalette.groupNavigation,
        label: t.nav.contact,
        icon: Compass,
        onSelect: () => jumpTo('contact'),
      },
      {
        id: 'pref-es',
        group: t.commandPalette.groupPreferences,
        label: t.commandPalette.switchToSpanish,
        icon: Globe,
        onSelect: () => {
          setLang('es');
          onClose();
        },
      },
      {
        id: 'pref-en',
        group: t.commandPalette.groupPreferences,
        label: t.commandPalette.switchToEnglish,
        icon: Globe,
        onSelect: () => {
          setLang('en');
          onClose();
        },
      },
      {
        id: 'pref-theme',
        group: t.commandPalette.groupPreferences,
        label:
          theme === 'dark'
            ? t.commandPalette.switchToLight
            : t.commandPalette.switchToDark,
        icon: theme === 'dark' ? Sun : Moon,
        onSelect: () => {
          setTheme(theme === 'dark' ? 'light' : 'dark');
          onClose();
        },
      },
      {
        id: 'act-copy-email',
        group: t.commandPalette.groupActions,
        label: copied ? t.contact.copiedEmail : t.commandPalette.copyDirectEmail,
        icon: copied ? Check : Copy,
        onSelect: () => {
          void navigator.clipboard?.writeText(PROFILE_DATA.contact.email);
          setCopied(true);
          window.setTimeout(() => {
            setCopied(false);
            onClose();
          }, 650);
        },
      },
      {
        id: 'act-cv',
        group: t.commandPalette.groupActions,
        label: t.commandPalette.downloadResume,
        icon: Download,
        onSelect: () => {
          const link = document.createElement('a');
          link.href = PROFILE_DATA.contact.cvUrl;
          link.download = 'CV_Personalizado_Henrik_Anderson_Oloroso.pdf';
          link.click();
          onClose();
        },
      },
      {
        id: 'act-github',
        group: t.commandPalette.groupActions,
        label: t.commandPalette.openGithubProfile,
        icon: ExternalLink,
        onSelect: () => {
          window.open(PROFILE_DATA.contact.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-linkedin',
        group: t.commandPalette.groupActions,
        label: t.commandPalette.openLinkedinProfile,
        icon: ExternalLink,
        onSelect: () => {
          window.open(PROFILE_DATA.contact.linkedinUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [copied, lang, setLang, setTheme, t, theme],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q),
    );
  }, [commands, query]);

  const grouped = useMemo(() => {
    const map = new Map<string, CommandItem[]>();
    for (const cmd of filtered) {
      const list = map.get(cmd.group) ?? [];
      list.push(cmd);
      map.set(cmd.group, list);
    }
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.a11y.openCommandPalette}
          className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-16 sm:pt-24"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="surface-card relative z-10 w-full max-w-xl overflow-hidden rounded-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.commandPalette.placeholder}
                className="w-full bg-transparent text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label={t.a11y.closeModal}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[var(--fg-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--fg-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[62vh] overflow-y-auto p-3">
              {grouped.length === 0 ? (
                <p className="py-8 text-center text-sm text-[var(--fg-muted)]">
                  {t.commandPalette.empty}
                </p>
              ) : (
                grouped.map(([groupName, items]) => (
                  <div key={groupName} className="mb-3 last:mb-0">
                    <p className="px-3 py-1.5 text-xs font-semibold text-[var(--fg-muted)]">
                      {groupName}
                    </p>
                    <div className="flex flex-col gap-1">
                      {items.map((cmd) => {
                        const Icon = cmd.icon;
                        return (
                          <button
                            key={cmd.id}
                            type="button"
                            onClick={cmd.onSelect}
                            className="flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-[var(--fg-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--fg-primary)]"
                          >
                            <Icon
                              className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                              aria-hidden="true"
                            />
                            <span className="flex-1 font-medium">{cmd.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-2 text-xs text-[var(--fg-muted)]">
              <span className="font-mono">@Anderson-Oloroso · DevFolio</span>
              <span className="font-mono">{t.commandPalette.escHint}</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
