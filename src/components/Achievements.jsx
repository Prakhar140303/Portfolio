import { motion } from 'framer-motion';
import { milestones } from '../Misc/content.js';


const Achievements = () => (
  <div className="space-y-6">
    {milestones.map((milestone, index) => (
      <motion.div
        key={milestone.title}
        initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col gap-4 rounded-3xl border border-pebble/80 bg-sand/50 p-6 shadow-sm dark:border-white/10 dark:bg-charcoal/60 md:flex-row md:items-center"
      >
        <div className="min-w-[90px] text-sm font-semibold uppercase tracking-[0.4em] text-pine">{milestone.year}</div>
        <div>
          <h3 className="font-headline text-2xl text-ink dark:text-snow">{milestone.title}</h3>
          <p className="mt-2 text-base text-ink/70 dark:text-snow/70">{milestone.detail}</p>
        </div>
      </motion.div>
    ))}
  </div>
);

export default Achievements;
