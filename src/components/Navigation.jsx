import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { setActiveSection, toggleTheme } from '../store/uiSlice.js';

const Navigation = ({ sections }) => {
  const dispatch = useDispatch();
  const { activeSection, theme } = useSelector((state) => state.ui);

  const handleNavigate = (id) => {
    dispatch(setActiveSection(id));
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const surfaceClass =
    theme === 'night'
      ? 'bg-night/85 border-white/5 text-snow'
      : 'bg-sand/90 border-ink/5 text-ink';

  return (
    <header className={`sticky top-0 z-50 backdrop-blur-2xl border-b ${surfaceClass}`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl border border-mint/50 bg-mint/20">
            <span className="text-lg font-semibold text-pine">PB</span>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-pine">Portfolio</p>
            <p className="font-headline text-lg">Prakhar Singh Parihar  </p>
          </div>
        </div>

        <nav className="hidden items-center gap-1 rounded-full border border-pebble/70 bg-white/60 px-2 py-1 text-sm font-medium text-ink md:flex dark:border-white/10 dark:bg-night/60 dark:text-snow">
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              className="relative rounded-full px-4 py-2"
              onClick={() => handleNavigate(section.id)}
            >
              {activeSection === section.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-mint/40"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10 capitalize">{section.label}</span>
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => dispatch(toggleTheme())}
            className="flex items-center gap-2 rounded-full border border-pebble/70 px-4 py-2 text-sm"
          >
            <span className="h-2 w-2 rounded-full bg-mint" />
            {theme === 'night' ? 'Day' : 'Night'} mode
          </button>
          <a
            href="mailto:prakhar.sde@example.com"
            className={`hidden rounded-full bg-ink px-5 py-2 text-sm font-semibold text-snow shadow-card transition hover:-translate-y-0.5 hover:bg-pine md:inline-flex`}
          >
            Book a chat
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
