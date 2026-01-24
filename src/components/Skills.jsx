import { toolkits } from '../Misc/content.js';

const Skills = () => (
  <div className="grid gap-5 md:grid-cols-2">
    {toolkits.map((kit) => (
      <div key={kit.title} className="rounded-3xl border border-pebble/80 bg-white/80 p-6 dark:border-white/10 dark:bg-night/60">
        <p className="text-xs uppercase tracking-[0.4em] text-pine">Capability</p>
        <h3 className="mt-2 font-headline text-2xl text-ink dark:text-snow">{kit.title}</h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {kit.items.map((item) => (
            <span
              key={item}
              className="rounded-full border border-pine/30 px-4 py-1 text-sm font-medium text-pine/80"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    ))}
  </div>
);

export default Skills;
