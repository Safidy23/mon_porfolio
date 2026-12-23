import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useI18n } from '../i18n/LanguageContext';
import { Home, Code2, FolderKanban, Briefcase, Mail } from 'lucide-react';

// Chaque entrée regroupe les sections de la page qui lui correspondent.
const ITEMS = [
  { key: 'bottom.home', href: '#home', icon: Home, sections: ['home', 'about'] },
  { key: 'bottom.skills', href: '#skills', icon: Code2, sections: ['skills'] },
  { key: 'bottom.projects', href: '#projects', icon: FolderKanban, sections: ['projects'] },
  {
    key: 'bottom.journey',
    href: '#experience',
    icon: Briefcase,
    sections: ['experience', 'education', 'services', 'process'],
  },
  { key: 'bottom.contact', href: '#contact', icon: Mail, sections: ['contact'] },
];

const SECTION_IDS = ITEMS.flatMap((item) => item.sections);

export default function BottomNav() {
  const { t } = useI18n();
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    let raf = null;
    const update = () => {
      raf = null;
      const marker = window.innerHeight * 0.4;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= marker) current = id;
      }
      setActiveSection(atBottom ? 'contact' : current);
    };
    const onScroll = () => {
      if (raf === null) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf !== null) cancelAnimationFrame(raf);
    };
  }, []);

  const handleClick = (event, href) => {
    event.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav
      aria-label={t('bottom.aria')}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-zinc-200/80 bg-white/85 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_-12px_rgba(0,0,0,0.18)] backdrop-blur-xl dark:border-white/10 dark:bg-surface/85 dark:shadow-[0_-8px_30px_-12px_rgba(0,0,0,0.7)] xl:hidden"
    >
      <ul className="mx-auto flex max-w-md items-stretch justify-around px-2">
        {ITEMS.map(({ key, href, icon: Icon, sections }) => {
          const active = sections.includes(activeSection);
          return (
            <li key={href} className="flex-1">
              <a
                href={href}
                onClick={(event) => handleClick(event, href)}
                aria-current={active ? 'true' : undefined}
                className={`relative flex min-h-[58px] flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-[11px] font-medium transition-colors duration-200 active:scale-95 ${
                  active
                    ? 'text-accent-dark dark:text-accent'
                    : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="bottom-nav-indicator"
                    className="absolute inset-x-3 top-0 h-0.5 rounded-full bg-accent"
                    transition={{ type: 'spring', stiffness: 500, damping: 36 }}
                  />
                )}
                <Icon size={21} strokeWidth={active ? 2.4 : 1.9} aria-hidden="true" />
                <span>{t(key)}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
