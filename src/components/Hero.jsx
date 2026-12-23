import { motion } from 'framer-motion';
import { ArrowRight, Code2, Download, Mail } from 'lucide-react';
import { portfolio } from '../data/portfolio';

const TECH_STRIP = portfolio.skills.flatMap((group) => group.items.map((item) => item.name));

function PortraitCard() {
  return (
    <div className="relative w-full max-w-sm">
      <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-accent/40 via-transparent to-emerald-500/30 blur-2xl" />
      <div className="glass-panel glow relative overflow-hidden rounded-[2rem] p-2">
        <img
          src={portfolio.personal.avatar}
          alt={portfolio.personal.name}
          className="aspect-[4/5] w-full rounded-[1.6rem] object-cover object-[50%_25%]"
        />
        <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/10 bg-zinc-950/70 p-4 backdrop-blur-md">
          <p className="flex items-center gap-2 font-mono text-xs text-accent">
            <Code2 size={14} />
            {'<developpeur />'}
          </p>
          <p className="mt-1 text-sm italic text-zinc-200">« {portfolio.personal.quote} »</p>
        </div>
      </div>
    </div>
  );
}

function TechMarquee() {
  const items = [...TECH_STRIP, ...TECH_STRIP];
  return (
    <div
      className="relative mt-12 overflow-hidden border-y border-zinc-200/70 py-4 dark:border-white/10 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      aria-label="Technologies utilisées"
    >
      <div className="flex w-max animate-marquee gap-10" aria-hidden="true">
        {items.map((name, index) => (
          <span
            key={index}
            className="font-mono text-sm font-medium text-zinc-500 dark:text-zinc-400"
          >
            <span className="mr-10 text-accent">/</span>
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-24 sm:pt-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 translate-x-1/3 translate-y-1/3 rounded-full bg-cyan-500/10 blur-[100px] dark:bg-accent/10" />

      <div className="section-container relative grid items-center gap-12 pb-8 pt-8 lg:grid-cols-2 lg:gap-8">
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
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Bonjour, je suis</p>
              <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-zinc-900 dark:text-white sm:text-4xl lg:text-5xl">
                <span className="bg-gradient-to-r from-accent to-cyan-500 bg-clip-text text-transparent">
                  {portfolio.personal.name}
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
            {portfolio.personal.title}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg"
          >
            {portfolio.personal.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-4 flex items-center gap-2 text-sm font-medium text-emerald-600 dark:text-emerald-400"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Disponible pour de nouveaux projets
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a href="#projects" className="btn-primary">
              Voir mes projets
              <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn-secondary">
              <Mail size={16} />
              Me contacter
            </a>
            <a href={portfolio.personal.cv} download className="btn-secondary">
              <Download size={16} />
              Télécharger mon CV
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:justify-end"
        >
          <div className="animate-float motion-reduce:animate-none">
            <PortraitCard />
          </div>
        </motion.div>
      </div>
      <TechMarquee />
    </section>
  );
}
