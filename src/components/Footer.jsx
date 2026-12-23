import { Github, Linkedin, Instagram, Facebook, Mail, ArrowUp } from 'lucide-react';
import { useI18n } from '../i18n/LanguageContext';

const NAV_LINKS = [
  { key: 'nav.home', href: '#home' },
  { key: 'nav.about', href: '#about' },
  { key: 'nav.skills', href: '#skills' },
  { key: 'nav.projects', href: '#projects' },
  { key: 'nav.experience', href: '#experience' },
  { key: 'nav.contact', href: '#contact' },
];

export default function Footer() {
  const { t, c } = useI18n();
  const year = new Date().getFullYear();
  const SOCIAL_LINKS = [
    { icon: Github, label: 'GitHub', href: c.social.github },
    { icon: Linkedin, label: 'LinkedIn', href: c.social.linkedin },
    { icon: Facebook, label: 'Facebook', href: c.social.facebook },
    { icon: Instagram, label: 'Instagram', href: c.social.instagram },
    { icon: Mail, label: 'Email', href: `mailto:${c.personal.email}` },
  ];

  return (
    <footer className="pb-[calc(4.5rem+env(safe-area-inset-bottom))] xl:pb-0 border-t border-zinc-200/70 dark:border-white/10">
      <div className="section-container grid gap-8 pb-8 pt-12 text-center sm:grid-cols-2 sm:gap-10 sm:pb-10 sm:pt-14 sm:text-left lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-2">
          <a href="#home" className="font-mono text-lg font-bold text-zinc-900 dark:text-white">
            <span className="text-accent">&lt;</span>
            {c.personal.name.split(' ')[0] || 'Portfolio'}
            <span className="text-accent">/&gt;</span>
          </a>
          <p className="mx-auto mt-3 max-w-sm text-sm sm:mx-0 leading-relaxed text-zinc-600 dark:text-zinc-400">
            {c.personal.title} — {c.personal.tagline}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">{t('footer.nav')}</h3>
          <ul className="mx-auto mt-4 grid max-w-xs grid-cols-3 gap-x-4 gap-y-3 sm:mx-0 sm:block sm:max-w-none sm:space-y-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="link-underline text-sm text-zinc-600 hover:text-accent dark:text-zinc-400"
                >
                  {t(link.key)}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">{t('footer.social')}</h3>
          <div className="mt-4 flex flex-wrap justify-center gap-2.5 sm:justify-start">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 text-zinc-600 transition-colors hover:border-accent hover:text-accent dark:border-white/10 dark:text-zinc-400"
              >
                <social.icon size={17} />
              </a>
            ))}
          </div>
          <p className="mt-4 break-all text-sm text-zinc-600 dark:text-zinc-400">
            {c.personal.email}
          </p>
        </div>
      </div>

      <div className="border-t border-zinc-200/70 dark:border-white/10">
        <div className="section-container flex flex-col items-center justify-center gap-4 py-6 sm:flex-row sm:justify-between">
          <p className="text-center text-xs text-zinc-500 dark:text-zinc-500">
            © {year} {c.personal.name}. {t('footer.rights')}
          </p>
          <a
            href="#home"
            aria-label={t('footer.top')}
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 sm:flex transition-colors hover:border-accent hover:text-accent dark:border-white/10 dark:text-zinc-400"
          >
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
