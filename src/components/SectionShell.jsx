import { motion } from 'framer-motion';

const SectionShell = ({ eyebrow, title, description, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.4 }}
    transition={{ duration: 0.6, ease: 'easeOut' }}
    className="rounded-extra border border-pebble/70 bg-white/80 p-10 shadow-card backdrop-blur-xl dark:border-white/10 dark:bg-charcoal/70"
  >
    <div className="space-y-6">
      <div className="space-y-3">
        {eyebrow && (
          <p className="text-xs uppercase tracking-[0.4em] text-pine">
            {eyebrow}
          </p>
        )}
        {title && (
          <h2 className="font-headline text-3xl font-semibold text-ink dark:text-snow">
            {title}
          </h2>
        )}
        {description && <p className="max-w-3xl text-base text-ink/70 dark:text-snow/70">{description}</p>}
      </div>
      <div>{children}</div>
    </div>
  </motion.div>
);

export default SectionShell;
