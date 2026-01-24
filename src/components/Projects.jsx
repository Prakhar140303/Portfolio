import { motion } from 'framer-motion';
import {projects} from '../Misc/content.js';

const Projects = () => (
  <div className="space-y-6">
    {projects.map((project) => (
      <motion.article
        key={project.title}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl border border-pebble/80 bg-sand/50 p-6 shadow-sm hover:-translate-y-1 hover:shadow-card transition  dark:border-white/10 dark:bg-charcoal/60"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h3 className="font-headline text-2xl text-ink dark:text-snow">{project.title}</h3>
          <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.3em] text-pine">
            {project.stack.map((tech) => (
              <span key={tech} className="rounded-full border border-pine/30 hover:bg-pine/50  cursor-pointer px-3 py-1">
                {tech}
              </span>
            ))}
          </div>
        </div>
        <p className="mt-4 text-base text-ink/70 dark:text-snow/70">{project.description}</p>
        <p className="mt-3 text-sm font-semibold text-pine">{project.impact}</p>
      </motion.article>
    ))}
  </div>
);

export default Projects;
