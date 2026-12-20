import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BarChart3,
  Brain,
  Briefcase,
  Code2,
  ExternalLink,
  GraduationCap,
  Layout,
  Mail,
  Menu,
  Send,
  Server,
  Sparkles,
  User,
  Wrench,
  X,
} from 'lucide-react';
import { profile, projects, skillCategories, timelineItems } from './data/portfolio';
import { FluidBackground } from './components/FluidBackground';
import { CustomCursor } from './components/CustomCursor';
import { MagneticButton } from './components/MagneticButton';
import { TiltCard } from './components/TiltCard';
import { submitContactMessage } from './lib/firebase';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#timeline', label: 'Timeline' },
  { href: '#contact', label: 'Contact' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

function GitHubIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function SkillIcon({ type, className = 'w-5 h-5' }) {
  switch (type) {
    case 'code':
      return <Code2 className={className} />;
    case 'layout':
      return <Layout className={className} />;
    case 'server':
      return <Server className={className} />;
    case 'brain':
      return <Brain className={className} />;
    case 'chart':
      return <BarChart3 className={className} />;
    case 'wrench':
      return <Wrench className={className} />;
    default:
      return <Code2 className={className} />;
  }
}

function TimelineIcon({ type }) {
  switch (type) {
    case 'Education':
      return <GraduationCap className="w-4 h-4 text-blue-400" />;
    case 'Experience':
      return <Briefcase className="w-4 h-4 text-violet-400" />;
    case 'Certification':
      return <Award className="w-4 h-4 text-cyan-400" />;
    default:
      return <Sparkles className="w-4 h-4 text-fuchsia-400" />;
  }
}

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSkillTab, setActiveSkillTab] = useState('all');
  const [activeProjectFilter, setActiveProjectFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [photoError, setPhotoError] = useState(false);

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [formFeedback, setFormFeedback] = useState(null);

  const projectCategories = ['All', ...new Set(projects.map((p) => p.category))];

  const displayedSkills =
    activeSkillTab === 'all'
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeSkillTab);

  const displayedProjects =
    activeProjectFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeProjectFilter);

  async function handleContactSubmit(e) {
    e.preventDefault();
    setFormFeedback(null);

    if (
      formState.name.trim().length < 2 ||
      formState.subject.trim().length < 2 ||
      formState.message.trim().length < 10
    ) {
      setFormFeedback({
        type: 'error',
        text: 'Please complete all fields (message must be at least 10 characters).',
      });
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitContactMessage(formState);
      if (result === 'saved') {
        setFormFeedback({
          type: 'success',
          text: 'Transmission received! Your message has been stored securely.',
        });
        setFormState({ name: '', email: '', subject: '', message: '' });
      } else {
        setFormFeedback({
          type: 'info',
          text: 'Firebase config (.env.local) is not linked yet. Add your project keys to enable live contact storage.',
        });
      }
    } catch {
      setFormFeedback({
        type: 'error',
        text: 'Unable to send right now. Please try again or reach out via email.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative min-h-screen text-slate-100">
      {/* Real-time 3D Fluid Morphing Shader Background */}
      <FluidBackground />
      <CustomCursor />

      {/* Glassmorphic Header */}
      <header className="fixed top-0 inset-x-0 z-50 border-b border-white/10 bg-[#040407]/55 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6">
          <a href="#hero" className="font-['Syne'] text-sm font-extrabold tracking-[0.22em] text-white uppercase">
            DEV<span className="text-violet-400">.</span>AI
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <MagneticButton
              href="#contact"
              className="rounded-full border border-violet-400/40 bg-violet-500/15 px-5 py-2 text-xs font-semibold tracking-wider text-violet-100 uppercase backdrop-blur-md transition hover:bg-violet-500/30"
            >
              Let&apos;s Connect
            </MagneticButton>
          </div>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-full border border-white/15 p-2 text-slate-200"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden border-t border-white/10 bg-[#07070d]/95 backdrop-blur-xl px-6"
            >
              <div className="flex flex-col gap-4 py-5">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-base font-medium text-slate-200 hover:text-violet-300"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* 1. HERO SECTION */}
        <section
          id="hero"
          className="relative flex min-h-screen flex-col justify-center px-6 pt-24 pb-16"
        >
          <div className="mx-auto w-full max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl"
            >
              <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-blue-400/25 bg-blue-500/10 px-4 py-1.5 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
                <span className="font-mono text-xs tracking-[0.2em] text-blue-200 uppercase">
                  {profile.greeting} {profile.name}
                </span>
              </div>

              <h1 className="font-['Syne'] text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Building{' '}
                <span className="gradient-text">Intelligent Experiences</span>{' '}
                Through Code &amp; Creativity.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {profile.subheadline}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <MagneticButton
                  href="#projects"
                  className="btn-futuristic-glow rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:brightness-110"
                >
                  Explore My Work
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>

                <MagneticButton
                  href="#contact"
                  className="glass-panel rounded-full px-7 py-3.5 text-sm font-semibold text-slate-100 transition hover:border-violet-400/50 hover:bg-white/10"
                >
                  Let&apos;s Connect
                </MagneticButton>
              </div>
            </motion.div>
          </div>

          {/* Animated Scroll Indicator */}
          <motion.a
            href="#about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            aria-label="Scroll to About section"
            className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-slate-400 transition hover:text-blue-300"
          >
            <span className="font-mono text-[10px] tracking-[0.26em] uppercase">Scroll</span>
            <div className="flex h-9 w-5 items-start justify-center rounded-full border border-slate-500/50 p-1.5">
              <div className="animate-scroll-dot h-2 w-1 rounded-full bg-gradient-to-b from-blue-400 to-violet-400" />
            </div>
          </motion.a>
        </section>

        {/* 2. ABOUT ME */}
        <section id="about" className="relative px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="grid items-center gap-12 lg:grid-cols-12"
            >
              {/* Profile Visual Card */}
              <div className="lg:col-span-5">
                <TiltCard className="glass-panel rounded-3xl p-3">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-blue-950/60 via-[#0a0b14] to-violet-950/60">
                    {!photoError ? (
                      <img
                        src={profile.profilePhoto}
                        alt="Developer portrait"
                        onError={() => setPhotoError(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-slate-400">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-500/10 text-violet-300">
                          <User className="w-8 h-8" />
                        </div>
                        <span className="font-mono text-xs tracking-widest uppercase">
                          Profile Photo Placeholder
                        </span>
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040407]/70 via-transparent to-transparent" />
                  </div>
                </TiltCard>
              </div>

              {/* Copy */}
              <div className="lg:col-span-7">
                <span className="font-mono text-xs tracking-[0.22em] text-violet-400 uppercase">
                  01 // About Me
                </span>
                <h2 className="mt-3 font-['Syne'] text-3xl font-bold text-white sm:text-5xl">
                  Engineering AI-driven products with precision &amp; craft.
                </h2>
                <p className="mt-6 text-base leading-relaxed text-slate-300">
                  {profile.aboutIntro}
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="glass-panel rounded-2xl p-5">
                    <h3 className="text-sm font-semibold text-blue-300">Technical Interests</h3>
                    <p className="mt-2 text-sm text-slate-400">{profile.interests}</p>
                  </div>
                  <div className="glass-panel rounded-2xl p-5">
                    <h3 className="text-sm font-semibold text-violet-300">Developer Mindset</h3>
                    <p className="mt-2 text-sm text-slate-400">{profile.mindset}</p>
                  </div>
                  <div className="glass-panel rounded-2xl p-5 sm:col-span-2">
                    <h3 className="text-sm font-semibold text-cyan-300">Education</h3>
                    <p className="mt-2 text-sm text-slate-400">{profile.educationSummary}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 3. TECHNICAL SKILLS */}
        <section id="skills" className="relative px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"
            >
              <div>
                <span className="font-mono text-xs tracking-[0.22em] text-blue-400 uppercase">
                  02 // Technical Skills
                </span>
                <h2 className="mt-3 font-['Syne'] text-3xl font-bold text-white sm:text-5xl">
                  Interactive Stack &amp; Arsenal
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveSkillTab('all')}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition cursor-pointer ${
                    activeSkillTab === 'all'
                      ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white'
                      : 'glass-panel text-slate-300 hover:text-white'
                  }`}
                >
                  All
                </button>
                {skillCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveSkillTab(cat.id)}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium transition cursor-pointer ${
                      activeSkillTab === cat.id
                        ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white'
                        : 'glass-panel text-slate-300 hover:text-white'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {displayedSkills.map((category) => (
                  <motion.div
                    key={category.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3 }}
                  >
                    <TiltCard className="glass-panel glass-panel-hover h-full rounded-2xl p-6">
                      <div className="mb-5 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/15 text-violet-300">
                          <SkillIcon type={category.icon} />
                        </div>
                        <h3 className="text-lg font-bold text-white">{category.label}</h3>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-blue-400/40 hover:bg-blue-500/15 hover:text-white"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </TiltCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* 4. FEATURED PROJECTS */}
        <section id="projects" className="relative px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="mb-12"
            >
              <span className="font-mono text-xs tracking-[0.22em] text-cyan-400 uppercase">
                03 // Featured Projects
              </span>
              <h2 className="mt-3 font-['Syne'] text-3xl font-bold text-white sm:text-5xl">
                Selected Builds
              </h2>

              <div className="mt-7 flex flex-wrap gap-2">
                {projectCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveProjectFilter(cat)}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium transition cursor-pointer ${
                      activeProjectFilter === cat
                        ? 'bg-white text-[#040407]'
                        : 'glass-panel text-slate-300 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {displayedProjects.map((project, idx) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                  >
                    <TiltCard className="glass-panel glass-panel-hover flex h-full flex-col rounded-3xl p-1.5">
                      {/* Visual preview header */}
                      <div
                        className={`relative flex aspect-[16/9] items-center justify-center overflow-hidden rounded-[20px] bg-gradient-to-br ${project.accent} border border-white/10`}
                      >
                        <div
                          className="absolute inset-0 opacity-25"
                          style={{
                            backgroundImage:
                              'linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)',
                            backgroundSize: '26px 26px',
                          }}
                        />
                        <div className="relative z-10 flex flex-col items-center gap-2 px-4 text-center">
                          <Sparkles className="w-6 h-6 text-blue-200" />
                          <span className="font-mono text-[10px] tracking-[0.2em] text-blue-100/90 uppercase">
                            {project.category}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col p-5">
                        <h3 className="text-lg font-bold leading-snug text-white">
                          {project.title}
                        </h3>
                        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
                          {project.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="mt-5 flex items-center gap-3 pt-4 border-t border-white/10">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 cursor-pointer"
                          >
                            View Project
                            <ExternalLink className="w-3.5 h-3.5" />
                          </button>

                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-blue-400/50 hover:text-white"
                          >
                            <GitHubIcon className="w-3.5 h-3.5" />
                            GitHub
                          </a>
                        </div>
                      </div>
                    </TiltCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* 5. EXPERIENCE & EDUCATION TIMELINE (Editable Placeholders) */}
        <section id="timeline" className="relative px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-5xl">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="mb-14 text-center"
            >
              <span className="font-mono text-xs tracking-[0.22em] text-violet-400 uppercase">
                04 // Journey
              </span>
              <h2 className="mt-3 font-['Syne'] text-3xl font-bold text-white sm:text-5xl">
                Experience &amp; Education
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400">
                Editable timeline placeholders — update with your verified details inside{' '}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-slate-200">
                  src/data/portfolio.js
                </code>
                .
              </p>
            </motion.div>

            <div className="relative border-l border-violet-500/30 pl-8 space-y-6">
              {timelineItems.map((item, idx) => (
                <motion.div
                  key={`${item.type}-${idx}`}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  className="relative"
                >
                  <div className="absolute -left-[41px] top-6 flex h-5 w-5 items-center justify-center rounded-full border border-violet-400/60 bg-[#040407] shadow-[0_0_16px_rgba(139,92,246,0.6)]">
                    <div className="h-2 w-2 rounded-full bg-violet-400" />
                  </div>

                  <div className="glass-panel glass-panel-hover rounded-2xl p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-blue-300 uppercase">
                        <TimelineIcon type={item.type} />
                        {item.type}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-300">
                        {item.period}
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-white">{item.title}</h3>
                    <p className="text-sm font-medium text-violet-300">{item.subtitle}</p>
                    <p className="mt-2 text-sm text-slate-400">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CONTACT SECTION */}
        <section id="contact" className="relative px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-6xl">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid gap-12 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <span className="font-mono text-xs tracking-[0.22em] text-blue-400 uppercase">
                  05 // Contact
                </span>
                <h2 className="mt-3 font-['Syne'] text-3xl font-bold text-white sm:text-5xl">
                  Let&apos;s Build Something Extraordinary.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-400">
                  Open to collaborations, AI/ML engineering roles, and creative product ideas. Reach out directly or send a message through the form.
                </p>

                <div className="mt-8 space-y-4">
                  <a
                    href={`mailto:${profile.email}`}
                    className="glass-panel glass-panel-hover flex items-center gap-4 rounded-2xl p-4"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
                        Email
                      </div>
                      <div className="text-sm font-medium text-white">{profile.email}</div>
                    </div>
                  </a>

                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-panel glass-panel-hover flex items-center gap-4 rounded-2xl p-4"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                      <LinkedInIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
                        LinkedIn
                      </div>
                      <div className="text-sm font-medium text-white">Connect on LinkedIn</div>
                    </div>
                  </a>

                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-panel glass-panel-hover flex items-center gap-4 rounded-2xl p-4"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
                      <GitHubIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
                        GitHub
                      </div>
                      <div className="text-sm font-medium text-white">Explore Repositories</div>
                    </div>
                  </a>
                </div>
              </div>

              <form
                onSubmit={handleContactSubmit}
                className="glass-panel rounded-3xl p-7 sm:p-9 lg:col-span-7"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block font-mono text-xs text-slate-300">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      maxLength={100}
                      placeholder="Your name"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-violet-400"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block font-mono text-xs text-slate-300">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      maxLength={160}
                      placeholder="you@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-violet-400"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="subject" className="mb-2 block font-mono text-xs text-slate-300">
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    required
                    maxLength={150}
                    placeholder="Project / Collaboration / Opportunity"
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-violet-400"
                  />
                </div>

                <div className="mt-5">
                  <label htmlFor="message" className="mb-2 block font-mono text-xs text-slate-300">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    maxLength={2000}
                    placeholder="Tell me about what you're building (min. 10 characters)..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-violet-400"
                  />
                </div>

                <div className="mt-6">
                  <MagneticButton
                    type="submit"
                    disabled={submitting}
                    className="btn-futuristic-glow w-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-8 py-3.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-60 sm:w-auto"
                  >
                    <Send className="w-4 h-4" />
                    {submitting ? 'Sending...' : 'Send Message'}
                  </MagneticButton>
                </div>

                {formFeedback && (
                  <div
                    role="status"
                    className={`mt-5 rounded-xl border px-4 py-3 text-sm ${
                      formFeedback.type === 'success'
                        ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
                        : formFeedback.type === 'error'
                        ? 'border-rose-400/30 bg-rose-500/10 text-rose-200'
                        : 'border-blue-400/30 bg-blue-500/10 text-blue-200'
                    }`}
                  >
                    {formFeedback.text}
                  </div>
                )}
              </form>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {profile.name} · Built with React, Vite, Tailwind CSS, Framer Motion &amp; Three.js
      </footer>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-7"
            >
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 hover:border-violet-400/50 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="font-mono text-xs tracking-widest text-violet-300 uppercase">
                {selectedProject.category}
              </span>
              <h3 id="project-modal-title" className="mt-2 font-['Syne'] text-2xl font-bold text-white">
                {selectedProject.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {selectedProject.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 font-mono text-xs text-blue-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-2.5 text-sm font-semibold text-white hover:brightness-110"
                >
                  <GitHubIcon className="w-4 h-4" />
                  View on GitHub
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/10 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
