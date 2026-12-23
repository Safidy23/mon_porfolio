import { forwardRef, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import TechIcon from './TechIcon';
import { useI18n } from '../i18n/LanguageContext';
import Reveal from './Reveal';
import ProjectModal from './ProjectModal';

const ProjectCard = forwardRef(function ProjectCard({ project, onOpen }, ref) {
  const { t } = useI18n();
  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group glass-panel flex flex-col overflow-hidden rounded-2xl transition-shadow duration-300 hover:shadow-xl hover:shadow-accent/5"
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="relative aspect-video w-full overflow-hidden text-left"
        aria-label={t('projects.details', { title: project.title })}
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 flex items-end justify-center gap-3 bg-gradient-to-t from-zinc-950/80 via-zinc-950/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-zinc-900 transition-transform duration-300 translate-y-2 group-hover:translate-y-0">
            {t('projects.view')}
          </span>
        </div>
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">{project.title}</h3>
          <span className="whitespace-nowrap rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-medium text-accent">
            {project.category}
          </span>
        </div>
        <p className="flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies?.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-1.5 rounded-md bg-zinc-100 px-2 py-1 text-[11px] font-medium text-zinc-600 dark:bg-white/5 dark:text-zinc-400"
            >
              <TechIcon name={tech} size={14} />
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-4 border-t border-zinc-200/70 pt-4 dark:border-white/10">
          {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="link-underline inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 hover:text-accent dark:text-zinc-400"
          >
            <Github size={15} />
            {t('projects.code')}
          </a>
          )}
          {project.demo ? (
            <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="link-underline inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 hover:text-accent dark:text-zinc-400"
          >
            <ExternalLink size={15} />
            {t('projects.demo')}
          </a>
            ) : (
            <span className="text-xs text-zinc-500 dark:text-zinc-400">{t('projects.soon')}</span>
            )}
        </div>
      </div>
    </motion.div>
  );
});

export default function Projects() {
  const { t, c } = useI18n();
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  const filters = useMemo(
    () => ['all', ...new Set(c.projects.map((project) => project.category))],
    [c]
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return c.projects;
    return c.projects.filter((project) => project.category === activeFilter);
  }, [activeFilter, c]);

  // On retient l'image (identifiant stable) pour que la fenêtre suive le changement de langue.
  const selectedProject = c.projects.find((project) => project.image === selectedImage) || null;

  return (
    <section id="projects" className="section-container py-12 sm:py-20">
      <Reveal>
        <p className="font-mono text-sm font-medium text-accent">{t('projects.kicker')}</p>
        <h2 className="section-heading mt-2">{t('projects.title')}</h2>
        <p className="section-subheading">
          {t('projects.subtitle')}
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-10 flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className="relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300"
            >
              {activeFilter === filter && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-zinc-900 dark:bg-white"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                />
              )}
              <span
                className={`relative z-10 ${
                  activeFilter === filter
                    ? 'text-white dark:text-zinc-900'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                {filter === 'all' ? t('projects.all') : filter}
              </span>
            </button>
          ))}
        </div>
      </Reveal>

      <motion.div
        layout
        className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} onOpen={(project) => setSelectedImage(project.image)} />
          ))}
        </AnimatePresence>
      </motion.div>

      <div className="mt-10 flex justify-center">
        <a
          href={c.social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
        >
          <Github size={16} />
          {t('projects.allRepos')}
        </a>
      </div>

      {filteredProjects.length === 0 && (
        <p className="mt-10 text-center text-sm text-zinc-500 dark:text-zinc-400">
          {t('projects.empty')}
        </p>
      )}

      <ProjectModal project={selectedProject} onClose={() => setSelectedImage(null)} />
    </section>
  );
}
