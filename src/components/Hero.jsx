import { motion } from 'framer-motion';
import { ArrowRight, Code2, Download, Mail } from 'lucide-react';
import TechIcon from './TechIcon';
import { useI18n } from '../i18n/LanguageContext';

function PortraitCard() {
  const { c } = useI18n();
  return (
    <div className="relative w-full max-w-[17rem] sm:max-w-sm">
      <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-accent/40 via-transparent to-emerald-500/30 blur-2xl" />
      <div className="glass-panel glow relative overflow-hidden rounded-[2rem] p-2">
        <img
          src={c.personal.avatar}
          alt={c.personal.name}
          className="aspect-[4/5] w-full rounded-[1.6rem] object-cover object-[50%_25%]"
        />
        <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/10 bg-zinc-950/70 p-4 backdrop-blur-md">
          <p className="flex items-center gap-2 font-mono text-xs text-accent">
            <Code2 size={14} />
            {'<developpeur />'}
          </p>
          <p className="mt-1 text-sm italic text-zinc-200">« {c.personal.quote} »</p>
        </div>
      </div>
    </div>
  );
}

function TechMarquee() {
  const { t, c } = useI18n();
  const TECH_STRIP = c.skills.flatMap((group) => group.items.map((item) => item.name));
  const items = [...TECH_STRIP, ...TECH_STRIP];
  return (
    <div
      className="relative mt-10 overflow-hidden border-y border-zinc-200/70 py-4 dark:border-white/10 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      aria-label={t('hero.techAria')}
    >
      <div className="flex w-max animate-marquee gap-10" aria-hidden="true">
        {items.map((name, index) => (
          <span
            key={index}
            className="font-mono text-sm font-medium text-zinc-500 dark:text-zinc-400"
          >
            <span className="mr-10 text-accent">/</span>
            <span className="inline-flex items-center gap-2">
              <TechIcon name={name} size={18} />
              {name}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  const { t, c } = useI18n();
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-20 sm:pt-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 hidden h-96 sm:block w-96 -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 hidden h-72 sm:block w-72 translate-x-1/3 translate-y-1/3 rounded-full bg-cyan-500/10 blur-[100px] dark:bg-accent/10" />

      <div className="section-container relative grid items-center gap-10 pb-6 pt-6 lg:grid-cols-2 lg:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mb-6"
          >
            <div>
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{t('hero.hello')}</p>
              <h1 className="break-words text-[1.9rem] font-extrabold leading-[1.15] tracking-tight text-zinc-900 dark:text-white sm:text-4xl lg:text-5xl">
                <span className="bg-gradient-to-r from-accent to-cyan-500 bg-clip-text text-transparent">
                  {c.personal.name}
                </span>
              </h1>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xl font-semibold text-zinc-700 dark:text-zinc-300 sm:text-2xl"
          >
            {c.personal.title}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg"
          >
            {c.personal.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-4 flex items-center gap-2 text-sm font-medium text-emerald-600 dark:text-emerald-400"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {t('hero.available')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4"
          >
            <a href="#projects" className="btn-primary col-span-2">
              {t('hero.projects')}
              <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn-secondary">
              <Mail size={16} />
              {t('hero.contact')}
            </a>
            <a href={c.personal.cv} download className="btn-secondary">
              <Download size={16} />
              <span className="sm:hidden">{t('hero.cvShort')}</span>
              <span className="hidden sm:inline">{t('hero.cv')}</span>
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:justify-end"
        >
          <div className="sm:animate-float motion-reduce:animate-none">
            <PortraitCard />
          </div>
        </motion.div>
      </div>
      <TechMarquee />
    </section>
  );
}
