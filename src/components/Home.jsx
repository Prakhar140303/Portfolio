import { motion } from 'framer-motion';

const sequences = [{
    type : 'link',
    url : 'https://drive.google.com/file/d/1EIyfi2B70hN803tmfyv1PcXU1KEwl85j/view?usp=sharing'
  }
  ,{
    type : 'text',
    content : 'SCAASGFPVSRSEMYWY'
  }
];

const stats = [
  { label: 'Product launches', value: '08', detail: 'led from idea to prod' },
  { label: 'Latency shaved', value: '210ms', detail: 'avg backend response' },
  { label: 'Open-source PRs', value: '47', detail: 'merged this year' },
];

const Home = () => (
  <section className="relative isolate overflow-hidden rounded-[40px] border border-pebble/80 bg-white/90 px-8 py-16 shadow-card dark:border-white/10 dark:bg-charcoal/80">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center"
    >
      <div className="space-y-8">
        <p className="text-xs uppercase tracking-[0.5em] text-pine">SDE student - Systems thinker</p>
        <h1 className="font-headline text-5xl leading-tight text-ink dark:text-snow">
          Computational tools for <span className="text-pine">efficient</span> products.
        </h1>
        <p className="max-w-2xl text-lg text-ink/70 dark:text-snow/70">
          I explore the edges where machine intelligence meets resilient engineering - building tooling, internal platforms,
          and clean abstractions that let teams ship faster without burning trust.
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-snow shadow-card transition hover:-translate-y-0.5 hover:bg-pine">
            Book a demo
          </button>
          <button className="rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink transition hover:border-ink hover:-translate-y-0.5 dark:text-snow">
            Get started
          </button>
        </div>
        <div className="grid gap-6 sm:grid-cols-3">
          {stats.map((item) => (
            <div key={item.label} className="rounded-2xl border border-pebble/70 bg-sand/40 px-4 py-5">
              <p className="text-3xl font-bold text-ink dark:text-snow">{item.value}</p>
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-pine">{item.label}</p>
              <p className="text-xs text-ink/60 dark:text-snow/60">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="relative h-full rounded-[32px] border border-mint/60 bg-gradient-to-b from-mintGlow/70 to-sand/40 p-6 shadow-card"
      >
        <div className="grid-lines absolute inset-0 opacity-50" />
        <div className="relative space-y-4">
          <p className="text-xs uppercase tracking-[0.6em] text-pine">Sequence playground</p>
          <div className="space-y-3">
            {sequences.map((sequence, index) => (
              <motion.div
                key={sequence}
                className="rounded-2xl border border-mint/60 bg-white/80 px-4 py-3 text-sm font-mono text-ink"
                animate={{
                  opacity: [0.7, 1, 0.7],
                  y: [0, -3, 0],
                }}
                transition={{ duration: 4 + index, repeat: Infinity, ease: 'easeInOut' }}
              >
                {
                  sequence.type === 'link' ? (
                    <a
                      href={sequence.url}
                      className="text-blue-600 underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Resume
                    </a>
                  ) : (
                    <span>{sequence.content}</span>
                  )
                }

              </motion.div>
            ))}
          </div>
          <div className="mt-6 space-y-2 rounded-2xl border border-ink/10 bg-white/60 p-4 text-sm text-ink/80">
            <p className="font-semibold text-ink">Realtime binder search</p>
            <p>Find residues with the strongest production impact based on telemetry plus embeddings.</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  </section>
);

export default Home;
