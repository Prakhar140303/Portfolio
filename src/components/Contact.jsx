import { motion } from 'framer-motion';
import { useState } from 'react';
import { Linkedin ,Github } from 'lucide-react';
const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', context: '' });
  const [status, setStatus] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus('Message queued. I will reply within 48 hours.');
    setForm({ name: '', email: '', context: '' });
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl border border-pebble/80 bg-white/90 p-6 shadow-card dark:border-white/10 dark:bg-night/60"
      >
        <div className="space-y-6">
          <div>
            <label htmlFor="name" className="text-sm font-semibold text-ink/80 dark:text-snow">
              Full name
            </label>
            <input
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-2xl border border-pebble/70 bg-transparent px-4 py-3 focus:border-pine focus:outline-none"
              placeholder="Ira Kapoor"
            />
          </div>
          <div>
            <label htmlFor="email" className="text-sm font-semibold text-ink/80 dark:text-snow">
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-2xl border border-pebble/70 bg-transparent px-4 py-3 focus:border-pine focus:outline-none"
              placeholder="name@uni.edu"
            />
          </div>
          <div>
            <label htmlFor="context" className="text-sm font-semibold text-ink/80 dark:text-snow">
              What should we build?
            </label>
            <textarea
              id="context"
              name="context"
              value={form.context}
              onChange={handleChange}
              required
              rows={5}
              className="mt-2 w-full rounded-2xl border border-pebble/70 bg-transparent px-4 py-3 focus:border-pine focus:outline-none"
              placeholder="Prototype idea, team context, deadlines..."
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-ink py-3 text-sm font-semibold text-snow transition hover:-translate-y-0.5 hover:bg-pine"
          >
            Send note
          </button>
          {status && <p className="text-center text-sm text-pine">{status}</p>}
        </div>
      </motion.form>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="rounded-3xl border border-pine/40 bg-gradient-to-b from-mintGlow/60 to-sand/30 p-6"
      >
        <p className="text-xs uppercase tracking-[0.4em] text-pine">Signal</p>
        <h3 className="mt-3 font-headline text-3xl text-ink">Let's co-design systems</h3>
        <p className="mt-4 text-sm text-ink/70">
          Based in Indore - open for platform internships, research partnerships, and short-cycle consulting sprints.
        </p>
        <div className="mt-6 space-y-2 text-md gap-2 flex flex-col">
          <p className="font-semibold text-ink">Preferred channels</p>
          <a href="mailto:prakharsingh130303@gmail.com" className="text-pine underline">
            prakharsingh130303@gmail.com
          </a>
          <div className='flex gap-4'>
            <a href="https://github.com/Prakhar140303" className='' target='_blank'><Github  className='size-12 hover:scale-125  duration-200  ' /></a>
            <a href="https://www.linkedin.com/in/prakhar140303/" target='_blank'><Linkedin className='size-12 hover:scale-125  duration-200  '/></a>

          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Contact;
