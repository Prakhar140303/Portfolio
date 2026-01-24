import { motion } from 'framer-motion';

const contributions = [
  {
    repo: 'open-sauced/insights',
    summary: 'Shipped cache-friendly API routes and docs for hooking engineering metrics dashboards.',
    metric: '+18% query speed',
  },
  {
    repo: 'web3community/devrel-kit',
    summary: 'Built a typed CLI that hydrates starter repos with governance config and test scaffolding.',
    metric: '400+ downloads',
  },
  {
    repo: 'microsoft/playwright',
    summary: 'Authored selective trace uploads with deterministic IDs for faster flake reproduction.',
    metric: 'adopted in v1.46',
  },
];

const Contributions = () => (
  <div className="grid gap-5 md:grid-cols-3">
    {contributions.map((item) => (
      <motion.div
        key={item.repo}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl border border-pebble/80 bg-white/80 p-5 shadow-card dark:border-white/10 dark:bg-night/60"
      >
        <p className="text-xs uppercase tracking-[0.4em] text-pine">Pull requests</p>
        <h3 className="mt-3 font-headline text-xl text-ink dark:text-snow">{item.repo}</h3>
        <p className="mt-2 text-sm text-ink/70 dark:text-snow/70">{item.summary}</p>
        <p className="mt-4 text-sm font-semibold text-pine">{item.metric}</p>
      </motion.div>
    ))}
  </div>
);

export default Contributions;
