import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Command, Download, Menu, Moon, Sun, X } from 'lucide-react';
import { BrandLogo } from '../brand/BrandLogo';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { PROFILE_DATA } from '../../data/profile';

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

const SECTION_IDS = ['home', 'architecture', 'projects', 'career', 'life', 'contact'] as const;
type SectionId = (typeof SECTION_IDS)[number];

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-22% 0px -58% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const navItems: { id: SectionId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'architecture', label: t.nav.architecture },
    { id: 'projects', label: t.nav.projects },
    { id: 'career', label: t.nav.career },
    { id: 'life', label: t.nav.life },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t.a11y.skipToContent}
      </a>

      <header className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-6">
        <div className="glass-dock mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-3.5 py-2.5 shadow-sm sm:px-5">
          {/* Personal Brand SVG Monogram + Handle */}
          <a
            href="#home"
            className="group flex items-center gap-3 rounded-xl py-1 pr-2 transition-colors"
            aria-label={`${PROFILE_DATA.fullName} — DevFolio`}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--fg-primary)] transition-transform duration-200 group-hover:scale-[1.04]">
              <BrandLogo variant="mark" size={26} />
            </span>
            <span className="flex flex-col">
              <span className="font-display text-sm font-bold tracking-tight text-[var(--fg-primary)] sm:text-base">
                {PROFILE_DATA.handle}
              </span>
              <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                DevFolio · v1.1
              </span>
            </span>
          </a>

          {/* Desktop Primary Navigation with Spatial Continuity Pill */}
          <nav
            aria-label={t.a11y.primaryNavigation}
            className="hidden items-center gap-1 lg:flex"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[var(--fg-primary)]'
                      : 'text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 -z-10 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Controls: Command Palette, Real-Time ES/EN Switcher, Dual-Theme Toggle, Mobile Trigger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label={t.a11y.openCommandPalette}
              className="hidden min-h-10 cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)] sm:inline-flex"
            >
              <Command className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>{t.nav.commandHint}</span>
              <kbd className="font-mono rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-1.5 py-0.5 text-[10px] text-[var(--fg-muted)]">
                Ctrl K
              </kbd>
            </button>

            {/* Real-Time Bilingual Pill Switcher (ES / EN) */}
            <div
              role="group"
              aria-label={t.a11y.switchLanguage}
              data-testid="language-switcher"
              className="relative flex min-h-10 items-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-1"
            >
              {(['es', 'en'] as const).map((code) => {
                const selected = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={selected}
                    data-testid={`lang-btn-${code}`}
                    className={`relative z-10 min-w-9 cursor-pointer rounded-lg px-2.5 py-1 font-mono text-xs font-semibold uppercase transition-colors ${
                      selected
                        ? 'text-white'
                        : 'text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="lang-active-pill"
                        className="absolute inset-0 -z-10 rounded-lg bg-[var(--accent-primary)]"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    {code}
                  </button>
                );
              })}
            </div>

            {/* Dual-Theme Toggle (Dark Obsidian Atelier <-> Light Daylight Blueprint) */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark' ? t.a11y.toggleThemeLight : t.a11y.toggleThemeDark
              }
              data-testid="theme-toggle"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)]"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-[var(--accent-tertiary)]" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
              )}
            </button>

            {/* Mobile Hamburger Button (44x44px touch target) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--fg-primary)] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Responsive Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="glass-dock mx-auto mt-2 max-w-7xl rounded-2xl p-4 shadow-lg lg:hidden"
            >
              <nav aria-label={t.a11y.primaryNavigation} className="flex flex-col gap-1.5">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex min-h-11 items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                          : 'text-[var(--fg-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--fg-primary)]'
                      }`}
                    >
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </nav>

              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-3">
                <a
                  href={PROFILE_DATA.contact.cvUrl}
                  download
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-primary-strong)]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{t.nav.downloadCv}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenCommandPalette();
                  }}
                  className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--fg-primary)]"
                >
                  <Command className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>{t.nav.commandHint}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
