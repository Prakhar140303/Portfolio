import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Navigation from './components/Navigation.jsx';
import SectionShell from './components/SectionShell.jsx';
import Home from './components/Home.jsx';
import Projects from './components/Projects.jsx';
import Contributions from './components/Contributions.jsx';
import Achievements from './components/Achievements.jsx';
import Skills from './components/Skills.jsx';
import Contact from './components/Contact.jsx';
import { setActiveSection } from './store/uiSlice';

const sections = [
  { id: 'home', label: 'home', hero: true, Component: Home },
  {
    id: 'projects',
    label: 'projects',
    eyebrow: 'Building with intent',
    title: 'Projects shipping leverage',
    description: 'Systems, platforms, and scrappy experiments that help teams move from idea to instrumented production quickly.',
    Component: Projects,
  },
  {
    id: 'contributions',
    label: 'contributions',
    eyebrow: 'Open source',
    title: 'Contributions that compound',
    description: 'PRs and community work where I obsess over developer ergonomics and reliability.',
    Component: Contributions,
  },
  {
    id: 'achievements',
    label: 'achievements',
    eyebrow: 'Signals',
    title: 'Moments that shaped my craft',
    description: 'Programs, residencies, and internships that taught me how to lead an engineering pod.',
    Component: Achievements,
  },
  {
    id: 'skills',
    label: 'skills',
    eyebrow: 'Toolkit',
    title: 'Skills for resilient engineering',
    description: 'Balanced mix of backend systems, data tooling, front-of-house craft, and product-thinking.',
    Component: Skills,
  },
  {
    id: 'contact',
    label: 'contact',
    eyebrow: 'Collaborate',
    title: "Let's co-design the next sprint",
    description: 'Quickest response via email - open to platform internships and research collabs.',
    Component: Contact,
  },
];

const App = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.ui.theme);

  useEffect(() => {
    document.body.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            dispatch(setActiveSection(entry.target.id));
          }
        });
      },
      { threshold: 0.55 },
    );

    sections.forEach(({ id }) => {
      const sectionElement = document.getElementById(id);
      if (sectionElement) {
        observer.observe(sectionElement);
      }
    });

    return () => observer.disconnect();
  }, [dispatch]);

  const surfaceClass = theme === 'night' ? 'bg-night text-snow' : 'bg-sand text-ink';

  return (
    <div className={`${surfaceClass} min-h-screen`}> 
      <Navigation sections={sections.map(({ id, label }) => ({ id, label }))} />
      <main className="relative mx-auto flex max-w-6xl flex-col gap-14 px-6 pb-24 pt-16">
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-70">
          <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-mint/40 blur-[120px]" />
          <div className="absolute right-10 top-40 h-40 w-40 rounded-full bg-pine/20 blur-3xl" />
        </div>
        {sections.map(({ id, hero, Component, ...meta }) => (
          <section key={id} id={id} className="scroll-mt-32">
            {hero ? (
              <Component />
            ) : (
              <SectionShell {...meta}>
                <Component />
              </SectionShell>
            )}
          </section>
        ))}
        <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 text-sm text-ink/70 dark:text-snow/70">
          <span>Copyright {new Date().getFullYear()} Prakhar Singh - Crafted with React, Redux, and Framer Motion.</span>
          <span>Made for people who value thoughtful systems.</span>
        </footer>
      </main>
    </div>
  );
};

export default App;