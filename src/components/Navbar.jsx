import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Download, Mail, Sun, Moon, Monitor, Globe, Check, ChevronDown } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { LANGUAGES, useI18n } from '../i18n/LanguageContext';

const NAV_LINKS = [
  { key: 'nav.home', href: '#home' },
  { key: 'nav.about', href: '#about' },
  { key: 'nav.skills', href: '#skills' },
  { key: 'nav.projects', href: '#projects' },
  { key: 'nav.experience', href: '#experience' },
  { key: 'nav.contact', href: '#contact' },
];

const THEME_OPTIONS = [
  { value: 'light', key: 'theme.light', icon: Sun },
  { value: 'dark', key: 'theme.dark', icon: Moon },
  { value: 'system', key: 'theme.system', icon: Monitor },
];

const capsuleButton =
  'flex h-9 items-center justify-center rounded-full text-zinc-600 transition-colors duration-200 hover:bg-zinc-200/70 hover:text-zinc-900 active:scale-95 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white';

/* Menu déroulant de langue : EN / FR / MG */
function LanguageMenu() {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = LANGUAGES.find((l) => l.code === lang);

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false);
    };
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={t('lang.change')}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`${capsuleButton} gap-1 px-2.5 text-xs font-bold tracking-wide`}
      >
        <Globe size={15} aria-hidden="true" />
        {current.short}
        <ChevronDown
          size={12}
          aria-hidden="true"
          className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label={t('nav.language')}
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className="absolute right-0 top-full z-50 mt-3 w-44 overflow-hidden rounded-2xl border border-zinc-200 bg-white p-1.5 shadow-2xl dark:border-white/10 dark:bg-surface-raised"
          >
            {LANGUAGES.map((language) => (
              <li key={language.code} role="option" aria-selected={language.code === lang}>
                <button
                  type="button"
                  onClick={() => {
                    setLang(language.code);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                    language.code === lang
                      ? 'bg-accent/10 font-semibold text-accent-dark dark:text-accent'
                      : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-white/5'
                  }`}
                >
                  <span className="w-6 font-mono text-xs font-bold">{language.short}</span>
                  <span className="flex-1">{language.label}</span>
                  {language.code === lang && <Check size={15} aria-hidden="true" />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

/* Bouton thème compact : clair -> sombre -> système */
function ThemeCycleButton() {
  const { theme, setTheme } = useTheme();
  const { t } = useI18n();
  const index = THEME_OPTIONS.findIndex((o) => o.value === theme);
  const current = THEME_OPTIONS[index === -1 ? 2 : index];
  const next = THEME_OPTIONS[(THEME_OPTIONS.indexOf(current) + 1) % THEME_OPTIONS.length];
  const Icon = current.icon;

  return (
    <button
      type="button"
      aria-label={t('theme.change', { mode: t(current.key) })}
      onClick={() => setTheme(next.value)}
      className={`${capsuleButton} w-9`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={current.value}
          initial={{ opacity: 0, rotate: -60, scale: 0.7 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 60, scale: 0.7 }}
          transition={{ duration: 0.18 }}
          className="flex"
        >
          <Icon size={17} aria-hidden="true" />
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

/* Sélecteurs complets (avec libellés) affichés dans le menu mobile */
function Segmented({ label, options, value, onChange }) {
  return (
    <div>
      <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
        {label}
      </p>
      <div
        role="group"
        aria-label={label}
        className="grid gap-1 rounded-2xl bg-zinc-100 p-1 dark:bg-white/5"
        style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
      >
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
            className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-2 text-sm font-medium transition-all duration-200 ${
              value === option.value
                ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-accent'
                : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            {option.icon && <option.icon size={15} aria-hidden="true" />}
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Navbar() {
  const { t, lang, setLang, c } = useI18n();
  const { theme, setTheme } = useTheme();
  const firstWord = c.personal.name.split(' ')[0] || 'Portfolio';
  // Sur petit écran, le logo est réduit aux initiales pour laisser la place aux boutons.
  const initials =
    c.personal.name
      .split(' ')
      .filter(Boolean)
      .slice(0, 3)
      .map((word) => word[0].toUpperCase())
      .join('') || 'P';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const closeMobile = () => {
    document.body.style.overflow = '';
    setMobileOpen(false);
  };

  const handleMobileNavClick = (event, href) => {
    event.preventDefault();
    closeMobile();
    const target = document.querySelector(href);
    if (target) {
      window.setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 10);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-zinc-200/80 bg-white/80 shadow-[0_8px_30px_-15px_rgba(0,0,0,0.15)] backdrop-blur-xl dark:border-white/10 dark:bg-surface/80 dark:shadow-[0_8px_30px_-15px_rgba(0,0,0,0.6)]'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="section-container flex h-16 items-center justify-between gap-3 !max-w-7xl sm:h-20">
        <a
          href="#home"
          className="group shrink-0 font-mono text-lg font-bold tracking-tight text-zinc-900 transition-transform duration-200 hover:scale-[1.03] dark:text-white"
        >
          <span className="text-accent transition-colors group-hover:text-accent-light">&lt;</span>
          <span className="min-[430px]:hidden">{initials}</span>
          <span className="hidden min-[430px]:inline">{firstWord}</span>
          <span className="text-accent transition-colors group-hover:text-accent-light">/&gt;</span>
        </a>

        <ul className="hidden items-center gap-6 whitespace-nowrap 2xl:gap-8 xl:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="link-underline text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              >
                {t(link.key)}
              </a>
            </li>
          ))}
        </ul>

        {/* Capsule d'actions : langue | thème | (menu sur mobile) */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5 rounded-full border border-zinc-200 bg-zinc-100/80 p-1 backdrop-blur dark:border-white/10 dark:bg-white/5">
            <LanguageMenu />
            <span className="h-5 w-px bg-zinc-300 dark:bg-white/15" aria-hidden="true" />
            <ThemeCycleButton />
            <span className="h-5 w-px bg-zinc-300 dark:bg-white/15 xl:hidden" aria-hidden="true" />
            <button
              type="button"
              aria-label={mobileOpen ? t('nav.menuClose') : t('nav.menuOpen')}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`${capsuleButton} w-9 xl:hidden ${
                mobileOpen ? '!bg-accent !text-zinc-900' : ''
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileOpen ? 'close' : 'open'}
                  initial={{ opacity: 0, rotate: -45 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 45 }}
                  transition={{ duration: 0.16 }}
                  className="flex"
                >
                  {mobileOpen ? <X size={18} /> : <Menu size={18} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>

          <div className="hidden items-center gap-2 xl:flex">
            <a
              href={c.personal.cv}
              download
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-accent hover:text-accent dark:border-white/15 dark:text-zinc-300"
            >
              <Download size={15} />
              {t('nav.cv')}
            </a>
            <a
              href="#contact"
              className="btn-primary !px-5 !py-2.5 text-sm shadow-lg shadow-accent/20"
            >
              <Mail size={15} />
              {t('nav.contact')}
            </a>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto overflow-x-hidden border-t border-zinc-200/70 dark:border-white/10 xl:hidden"
          >
            <div className="section-container space-y-6 py-5 pb-8">
              <ul className="grid grid-cols-2 gap-2">
                {NAV_LINKS.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: index * 0.04 }}
                  >
                    <a
                      href={link.href}
                      onClick={(event) => handleMobileNavClick(event, link.href)}
                      className="flex min-h-[52px] items-center rounded-2xl border border-zinc-200 bg-white/60 px-4 text-[15px] font-semibold text-zinc-800 transition-all duration-200 active:scale-[0.97] active:border-accent dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-200"
                    >
                      {t(link.key)}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="space-y-4">
                <Segmented
                  label={t('nav.language')}
                  value={lang}
                  onChange={setLang}
                  options={LANGUAGES.map((l) => ({ value: l.code, label: l.label }))}
                />
                <Segmented
                  label={t('nav.theme')}
                  value={theme}
                  onChange={setTheme}
                  options={THEME_OPTIONS.map((o) => ({ value: o.value, label: t(o.key), icon: o.icon }))}
                />
              </div>

              <div className="flex gap-3">
                <a href={c.personal.cv} download onClick={closeMobile} className="btn-secondary flex-1 text-sm">
                  <Download size={15} />
                  {t('nav.cv')}
                </a>
                <a
                  href="#contact"
                  onClick={(event) => handleMobileNavClick(event, '#contact')}
                  className="btn-primary flex-1 text-sm"
                >
                  <Mail size={15} />
                  {t('nav.contact')}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
