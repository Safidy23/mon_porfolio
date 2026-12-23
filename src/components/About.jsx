import { Code2, FolderKanban, Hammer, Quote } from 'lucide-react';
import { useI18n } from '../i18n/LanguageContext';
import AnimatedCounter from './AnimatedCounter';
import Reveal from './Reveal';

// Les statistiques reprennent la couleur d'accent du portfolio.
const STAT_STYLE = {
  bar: 'from-accent to-accent-dark',
  tint: 'bg-accent/10 text-accent-dark dark:text-accent',
  number: 'from-accent-dark to-accent dark:from-accent dark:to-accent-light',
  glow: 'hover:shadow-accent/20 hover:border-accent/50',
};
const STAT_ICONS = [FolderKanban, Code2, Hammer];

export default function About() {
  const { t, c } = useI18n();
  const ABOUT_POINTS = [
    { label: t('about.specialty'), text: c.about.specialty },
    { label: t('about.approach'), text: c.about.approach },
    { label: t('about.goals'), text: c.about.goals },
    { label: t('about.passion'), text: c.about.passion },
  ];
  return (
    <section id="about" className="section-container py-12 sm:py-20">
      <Reveal>
        <p className="font-mono text-sm font-medium text-accent">{t('about.kicker')}</p>
        <h2 className="section-heading mt-2">{t('about.title')}</h2>
        <p className="section-subheading">{c.personal.description}</p>
      </Reveal>

      {c.personal.quote && (
        <Reveal delay={0.1}>
          <figure className="relative mt-10 overflow-hidden rounded-3xl border border-accent/20 bg-gradient-to-br from-accent/10 via-transparent to-accent/5 px-6 py-10 text-center sm:px-12 sm:py-14">
            <Quote
              size={72}
              className="pointer-events-none absolute -left-2 -top-2 rotate-180 text-accent/10 sm:left-4 sm:top-4 sm:size-24"
              aria-hidden="true"
            />
            <figcaption className="relative font-mono text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              {t('about.slogan')}
            </figcaption>
            <blockquote className="relative mx-auto mt-4 max-w-3xl">
              <p className="text-balance bg-gradient-to-r from-zinc-900 via-accent-dark to-accent bg-clip-text text-2xl font-extrabold leading-snug tracking-tight text-transparent dark:from-white dark:via-accent-light dark:to-accent sm:text-4xl">
                « {c.personal.quote} »
              </p>
            </blockquote>
            <span className="relative mx-auto mt-6 block h-1 w-16 rounded-full bg-gradient-to-r from-accent to-accent-dark" aria-hidden="true" />
          </figure>
        </Reveal>
      )}

      <ol className="mt-14 border-t border-zinc-200 dark:border-white/10">
        {ABOUT_POINTS.map((point, index) => (
          <Reveal as="li" key={point.label} delay={index * 0.08}>
            <div className="group relative grid gap-3 border-b border-zinc-200 py-7 transition-colors duration-300 dark:border-white/10 md:grid-cols-[5rem_14rem_1fr] md:items-baseline md:gap-8 md:py-9">
              <span
                className="absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-accent transition-transform duration-500 group-hover:scale-y-100"
                aria-hidden="true"
              />
              <span
                className="font-mono text-4xl font-extrabold leading-none text-transparent [-webkit-text-stroke:1px_rgb(var(--color-accent))] transition-colors duration-300 group-hover:text-accent/20 md:text-5xl md:pl-4"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark dark:text-accent md:text-sm">
                {point.label}
              </h3>
              <p className="text-base leading-relaxed text-zinc-700 transition-transform duration-300 dark:text-zinc-300 md:group-hover:translate-x-1">
                {point.text}
              </p>
            </div>
          </Reveal>
        ))}
      </ol>

      <div className="mt-14 grid grid-cols-3 gap-2.5 sm:gap-4">
        {c.stats.map((stat, index) => {
          const style = STAT_STYLE;
          const StatIcon = STAT_ICONS[index % STAT_ICONS.length];
          return (
            <Reveal key={stat.label} delay={index * 0.1} className="h-full">
              <div
                className={`glass-panel relative h-full overflow-hidden rounded-2xl px-2 pb-5 pt-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:px-6 sm:pb-8 sm:pt-9 ${style.glow}`}
              >
                <span
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style.bar}`}
                  aria-hidden="true"
                />
                <span
                  className={`mx-auto mb-3 flex h-9 w-9 items-center justify-center rounded-xl sm:h-11 sm:w-11 ${style.tint}`}
                >
                  <StatIcon size={18} aria-hidden="true" />
                </span>
                <p
                  className={`flex items-center justify-center bg-gradient-to-r bg-clip-text text-2xl font-extrabold text-transparent sm:text-4xl ${style.number}`}
                >
                  +<AnimatedCounter value={stat.value} delay={index * 0.1} />
                </p>
                <p className="mt-1.5 text-[11px] font-medium leading-tight text-zinc-600 dark:text-zinc-400 sm:mt-2 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
