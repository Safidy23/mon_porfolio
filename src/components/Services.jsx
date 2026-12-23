import { useI18n } from '../i18n/LanguageContext';
import Reveal from './Reveal';

export default function Services() {
  const { t, c } = useI18n();

  return (
    <section id="services" className="section-container py-12 sm:py-20">
      <Reveal>
        <p className="font-mono text-sm font-medium text-accent">{t('services.kicker')}</p>
        <h2 className="section-heading mt-2">{t('services.title')}</h2>
        <p className="section-subheading">{t('services.subtitle')}</p>
      </Reveal>

      <ul className="mt-12 divide-y divide-zinc-200 overflow-hidden rounded-3xl border border-zinc-200 bg-white/50 dark:border-white/10 dark:divide-white/10 dark:bg-white/[0.02]">
        {c.services.map((service, index) => (
          <Reveal as="li" key={service.title} delay={index * 0.06}>
            <div className="group relative isolate flex flex-col gap-2 px-5 py-6 sm:px-8 md:grid md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1.1fr)] md:items-center md:gap-6 md:py-8">
              {/* Balayage de couleur au survol / au toucher */}
              <span
                className="absolute inset-0 -z-10 origin-left scale-x-0 bg-gradient-to-r from-accent/15 via-accent/5 to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100 group-active:scale-x-100"
                aria-hidden="true"
              />
              {/* Repère vertical qui se déploie */}
              <span
                className="absolute inset-y-0 left-0 w-1 origin-center scale-y-0 bg-accent transition-transform duration-300 group-hover:scale-y-100 group-active:scale-y-100"
                aria-hidden="true"
              />

              <span
                className="font-mono text-xs font-semibold tracking-widest text-accent-dark/70 transition-colors duration-300 group-hover:text-accent-dark dark:text-accent/60 dark:group-hover:text-accent"
                aria-hidden="true"
              >
                /{String(index + 1).padStart(2, '0')}
              </span>

              <h3 className="text-xl font-bold leading-tight tracking-tight text-zinc-900 transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-accent-dark dark:text-white dark:group-hover:text-accent sm:text-2xl">
                {service.title}
              </h3>

              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 md:text-base">
                {service.description}
              </p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
