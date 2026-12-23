import { Briefcase } from 'lucide-react';
import TechIcon from './TechIcon';
import { useI18n } from '../i18n/LanguageContext';
import Reveal from './Reveal';

export default function Experience() {
  const { t, c } = useI18n();
  return (
    <section id="experience" className="section-container py-12 sm:py-20">
      <Reveal>
        <p className="font-mono text-sm font-medium text-accent">{t('experience.kicker')}</p>
        <h2 className="section-heading mt-2">{t('experience.title')}</h2>
        <p className="section-subheading">{t('experience.subtitle')}</p>
      </Reveal>

      <ol className="relative mt-14 space-y-10 border-l border-zinc-200 pl-8 dark:border-white/10 sm:pl-10">
        {c.experiences.map((experience, index) => (
          <Reveal
            as="li"
            key={`${experience.role}-${index}`}
            delay={index * 0.1}
            className="relative"
          >
            <span className="absolute -left-[9px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-white dark:bg-surface" />
            <div className="glass-panel rounded-2xl p-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                  {experience.period}
                </span>
              </div>
              <h3 className="mt-3 flex items-center gap-2 text-lg font-semibold text-zinc-900 dark:text-white">
                <Briefcase size={18} className="text-accent" />
                {experience.role}
              </h3>
              {experience.organization && (
                <p className="mt-1 text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  {experience.organization}
                </p>
              )}
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {experience.description}
              </p>
              {experience.missions?.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {experience.missions.map((mission) => (
                    <li
                      key={mission}
                      className="flex gap-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {mission}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {experience.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-md bg-zinc-100 px-2 py-1 text-[11px] font-medium text-zinc-600 dark:bg-white/5 dark:text-zinc-400"
                  >
                    <TechIcon name={tech} size={14} />
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
