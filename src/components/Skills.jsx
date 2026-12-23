import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useI18n } from '../i18n/LanguageContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import Reveal from './Reveal';
import TechIcon from './TechIcon';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
};

const arrowClass =
  'absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-200 bg-white/95 text-zinc-700 shadow-lg backdrop-blur transition-all duration-200 hover:border-accent hover:text-accent active:scale-90 dark:border-white/15 dark:bg-surface-raised/95 dark:text-zinc-200';

/* Une catégorie de compétences : cartes défilables de gauche à droite avec flèches */
function SkillRow({ group }) {
  const { t } = useI18n();
  const reducedMotion = useReducedMotion();
  const scrollerRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateArrows = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return undefined;
    updateArrows();
    el.addEventListener('scroll', updateArrows, { passive: true });
    window.addEventListener('resize', updateArrows);
    const observer = new ResizeObserver(updateArrows);
    observer.observe(el);
    return () => {
      el.removeEventListener('scroll', updateArrows);
      window.removeEventListener('resize', updateArrows);
      observer.disconnect();
    };
  }, [updateArrows, group]);

  const scrollByPage = (direction) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * Math.max(el.clientWidth * 0.8, 180),
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <div className="relative">
      <button
        type="button"
        aria-label={t('skills.prev')}
        onClick={() => scrollByPage(-1)}
        tabIndex={canPrev ? 0 : -1}
        className={`${arrowClass} -left-2 sm:-left-5 ${
          canPrev ? 'opacity-100' : 'pointer-events-none scale-75 opacity-0'
        }`}
      >
        <ChevronLeft size={20} aria-hidden="true" />
      </button>

      <motion.div
        ref={scrollerRef}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        tabIndex={0}
        role="group"
        aria-label={group.category}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto scroll-smooth px-5 pb-3 pt-1 sm:mx-0 sm:scroll-px-0 sm:px-0"
      >
        {group.items.map((skill) => (
          <motion.div
            key={skill.name}
            variants={itemVariants}
            className="group glass-panel flex w-[9.5rem] shrink-0 snap-start flex-col items-center gap-3 rounded-2xl p-5 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5 sm:w-48"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-zinc-100 ring-1 ring-zinc-200/70 transition-transform duration-300 group-hover:scale-110 dark:bg-white/[0.06] dark:ring-white/10">
              <TechIcon name={skill.name} size={30} />
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-900 dark:text-white">{skill.name}</p>
              <p className="mt-1 text-xs leading-snug text-zinc-500 dark:text-zinc-400">
                {skill.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <button
        type="button"
        aria-label={t('skills.next')}
        onClick={() => scrollByPage(1)}
        tabIndex={canNext ? 0 : -1}
        className={`${arrowClass} -right-2 sm:-right-5 ${
          canNext ? 'opacity-100' : 'pointer-events-none scale-75 opacity-0'
        }`}
      >
        <ChevronRight size={20} aria-hidden="true" />
      </button>
    </div>
  );
}

export default function Skills() {
  const { t, c } = useI18n();
  return (
    <section id="skills" className="section-container py-12 sm:py-20">
      <Reveal>
        <p className="font-mono text-sm font-medium text-accent">{t('skills.kicker')}</p>
        <h2 className="section-heading mt-2">{t('skills.title')}</h2>
        <p className="section-subheading">{t('skills.subtitle')}</p>
      </Reveal>

      <div className="mt-14 space-y-12">
        {c.skills.map((group) => (
          <div key={group.category}>
            <h3 className="mb-5 text-lg font-semibold text-zinc-900 dark:text-white">
              {group.category}
            </h3>
            <SkillRow group={group} />
          </div>
        ))}
      </div>
    </section>
  );
}
