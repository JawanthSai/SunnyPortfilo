import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Brain,
  Code2,
  ExternalLink,
  GraduationCap,
  MapPin,
  Menu,
  Phone,
  Send,
  Shield,
  ShieldCheck,
  Trophy,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import {
  achievements,
  certifications,
  education,
  experiences,
  profile,
  projects,
  skillGroups,
  stats,
} from './data/portfolio';
import { PhotoSlot } from './components/PhotoSlot';
import { CyberBackground } from './components/CyberBackground';
import { MouseGlow } from './components/MouseGlow';
import { submitContactMessage } from './lib/firebase';

const navLinks = [
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#credentials', label: 'Credentials' },
];

const categories = ['All', 'AI & Security', 'IoT Security', 'Machine Learning'];

function LinkedInIcon({ size = 15, color = 'currentColor' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function renderSkillIcon(icon) {
  switch (icon) {
    case 'shield':
      return <Shield size={18} />;
    case 'brain':
      return <Brain size={18} />;
    case 'code':
      return <Code2 size={18} />;
    case 'wrench':
      return <Wrench size={18} />;
    case 'users':
      return <Users size={18} />;
    default:
      return <Code2 size={18} />;
  }
}

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [scrollY, setScrollY] = useState(0);

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [formFeedback, setFormFeedback] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY || 0);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const safeIndex = activeSlide % Math.max(filteredProjects.length, 1);

  const visibleProjects = [];
  const count = Math.min(3, filteredProjects.length);
  for (let i = 0; i < count; i++) {
    visibleProjects.push(filteredProjects[(safeIndex + i) % filteredProjects.length]);
  }

  function handlePrev() {
    setActiveSlide((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  }

  function handleNext() {
    setActiveSlide((prev) => (prev + 1) % filteredProjects.length);
  }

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
        text: 'Please fill out all fields (message must be at least 10 characters).',
      });
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitContactMessage(formState);
      if (result === 'saved') {
        setFormFeedback({
          type: 'success',
          text: 'Message sent securely! Thank you for reaching out.',
        });
        setFormState({ name: '', email: '', subject: '', message: '' });
      } else {
        setFormFeedback({
          type: 'info',
          text: 'Firebase config (.env.local) is not connected yet. Add your SUNNY project web keys to enable live submissions, or reach out via LinkedIn or phone.',
        });
      }
    } catch {
      setFormFeedback({
        type: 'error',
        text: 'Could not send message right now. Please try again or reach out via LinkedIn.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  const parallaxOffset = Math.min(scrollY * 0.28, 180);

  return (
    <>
      <CyberBackground />
      <MouseGlow />

      {/* Minimal Fixed Top Header */}
      <header className="navbar">
        <div className="container">
          <div className="navbar-inner">
            <a href="#top" className="brand">
              SUNNY <span>/</span> SEC
            </a>

            <div className="nav-right">
              <nav aria-label="Primary navigation">
                <ul className="nav-links">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </nav>

              <a href="#contact" className="btn btn-dark btn-sm nav-cta-desktop">
                Connect
              </a>

              <button
                type="button"
                className="menu-toggle"
                aria-label="Toggle menu"
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              Connect
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* BAND 1: FULL-BLEED HERO (Borderless Cutout Portrait + Bold Parallax Typography) */}
        <section className="hero-full">
          <div className="hero-canvas">
            <div className="hero-giant-text" aria-hidden="true">
              <span
                className="hero-giant-word"
                style={{ transform: `translate3d(${-parallaxOffset * 0.45}px, 0, 0)` }}
              >
                CYBER
              </span>
              <span
                className="hero-giant-word right"
                style={{ transform: `translate3d(${parallaxOffset * 0.45}px, 0, 0)` }}
              >
                AI
              </span>
            </div>

            <div className="hero-cutout-wrap">
              <img
                src={profile.profilePhotoPath}
                alt={profile.fullName}
                className="hero-cutout-img"
                style={{ transform: `translate3d(0, ${parallaxOffset * 0.14}px, 0)` }}
              />
            </div>

            <div className="hero-corner-left">
              <div className="hero-kicker">Penetration Testing · OSINT · LLMs</div>
              <h1>{profile.fullName}</h1>
              <p>
                Cybersecurity professional &amp; B.Tech. graduate building AI-powered security agents for automated defense and reconnaissance.
              </p>
              <a href="#projects" className="btn btn-dark">
                Explore Work <ArrowRight size={14} />
              </a>
            </div>

            <div className="hero-corner-right">
              <span className="hero-corner-link">
                {profile.location}
                <MapPin size={14} />
              </span>
              <a href={profile.phoneHref} className="hero-corner-link">
                {profile.phone}
                <Phone size={14} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hero-corner-link">
                LinkedIn Profile
                <LinkedInIcon size={14} />
              </a>
            </div>
          </div>

          <div className="hero-bottom-strip">
            <div className="container">
              <div className="hero-metrics-row">
                {stats.map((item) => (
                  <div key={item.label}>
                    <div className="metric-num">{item.value}</div>
                    <div className="metric-lbl">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* BAND 2: FIELD EXPERIENCE */}
        <section id="experience" className="band-experience">
          <div
            className="band-bg-word"
            aria-hidden="true"
            style={{ transform: `translate(-50%, -50%) translate3d(${(scrollY - 700) * 0.1}px, 0, 0)` }}
          >
            NEGD · MEITY
          </div>

          <div className="container">
            {experiences.map((exp) => (
              <div key={exp.role} className="exp-grid">
                <div>
                  <span className="section-label">01 / Experience</span>
                  <h2 className="big-heading">{exp.role}</h2>
                  <div className="exp-org">{exp.organization}</div>
                  <span className="exp-period">{exp.period}</span>

                  <ul className="exp-list">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="tags-row">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="exp-photo-clean">
                  <PhotoSlot
                    src={exp.photoPath}
                    alt={`${exp.role} at ${exp.organization}`}
                    label="EXPERIENCE"
                    objectPosition="center top"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BAND 3: PROJECTS CAROUSEL ("FIND YOUR CUP" style) */}
        <section id="projects" className="band-projects">
          <div className="container">
            <div className="center-head">
              <span className="section-label">02 / Selected Work</span>
              <h2 className="stacked-title">
                EXPLORE MY
                <br />
                <span>PROJECTS</span>
              </h2>
            </div>

            <div className="filter-bar" role="tablist" aria-label="Filter projects">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => {
                    setActiveCategory(cat);
                    setActiveSlide(0);
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="carousel-shell">
              {filteredProjects.length > 1 && (
                <button
                  type="button"
                  className="carousel-arrow"
                  aria-label="Previous project"
                  onClick={handlePrev}
                >
                  <ArrowLeft size={18} />
                </button>
              )}

              <div className="carousel-track">
                {visibleProjects.map((project, idx) => (
                  <article
                    key={project.id}
                    className={`showcase-card ${idx === 1 || visibleProjects.length === 1 ? 'featured' : ''}`}
                    onClick={() => setSelectedProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                  >
                    <div className="showcase-thumb">
                      <PhotoSlot
                        src={project.photoPath}
                        alt={project.title}
                        label={project.category.toUpperCase()}
                      />
                    </div>
                    <div className="showcase-body">
                      <div className="showcase-cat">{project.category}</div>
                      <h3 className="showcase-title">{project.title}</h3>
                      <p className="showcase-desc">{project.summary}</p>
                      <button type="button" className="btn btn-dark btn-sm" style={{ alignSelf: 'flex-start' }}>
                        Inspect <ArrowRight size={13} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              {filteredProjects.length > 1 && (
                <button
                  type="button"
                  className="carousel-arrow"
                  aria-label="Next project"
                  onClick={handleNext}
                >
                  <ArrowRight size={18} />
                </button>
              )}
            </div>

            {filteredProjects.length > 1 && (
              <div className="carousel-dots" aria-label="Project slides">
                {filteredProjects.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`dot-btn ${idx === safeIndex ? 'active' : ''}`}
                    aria-label={`Show ${p.title}`}
                    onClick={() => setActiveSlide(idx)}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* BAND 4: SKILLS */}
        <section id="skills" className="band-skills">
          <div className="container">
            <div className="center-head">
              <span className="section-label">03 / Capabilities</span>
              <h2 className="big-heading">Technical Arsenal</h2>
            </div>

            <div className="skills-grid">
              {skillGroups.map((group) => (
                <div key={group.title} className="skill-panel">
                  <div className="skill-head">
                    <div className="skill-icon">{renderSkillIcon(group.icon)}</div>
                    <h3 className="skill-title">{group.title}</h3>
                  </div>
                  <div className="tags-row">
                    {group.items.map((item) => (
                      <span key={item} className="tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BAND 5: CREDENTIALS */}
        <section id="credentials" className="band-credentials">
          <div className="container">
            <div className="center-head">
              <span className="section-label">04 / Background</span>
              <h2 className="big-heading">Education &amp; Honors</h2>
            </div>

            <div className="two-col">
              <div className="skill-panel">
                <div className="skill-head">
                  <div className="skill-icon">
                    <GraduationCap size={18} />
                  </div>
                  <h3 className="skill-title">Education</h3>
                </div>
                <div className="timeline">
                  {education.map((edu) => (
                    <div key={edu.degree} className="timeline-item">
                      <div className="timeline-period">{edu.period}</div>
                      <h4 className="timeline-title">{edu.degree}</h4>
                      <div className="timeline-meta">
                        {edu.institution} · <strong>{edu.score}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
                <div className="skill-panel">
                  <div className="skill-head">
                    <div className="skill-icon">
                      <Award size={18} />
                    </div>
                    <h3 className="skill-title">Certifications</h3>
                  </div>
                  <ul className="clean-list">
                    {certifications.map((cert) => (
                      <li key={cert.name}>
                        <ShieldCheck size={16} className="list-icon" />
                        <span>
                          <span className="list-title">{cert.name}</span> — {cert.issuer}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="skill-panel">
                  <div className="skill-head">
                    <div className="skill-icon">
                      <Trophy size={18} />
                    </div>
                    <h3 className="skill-title">Achievements</h3>
                  </div>
                  <ul className="clean-list">
                    {achievements.map((ach) => (
                      <li key={ach.title}>
                        <Trophy size={16} className="list-icon" />
                        <span>
                          <span className="list-title">{ach.title}</span> — {ach.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BAND 6: ESPRESSO DARK CONTACT FINALE */}
        <section id="contact" className="band-contact">
          <div className="container">
            <span className="section-label" style={{ color: '#e5a98b' }}>
              05 / Connect
            </span>
            <h2 className="big-heading">Let&apos;s Work Together</h2>

            <div className="contact-grid">
              <div>
                <div className="contact-row">
                  <div className="contact-icon">
                    <Phone size={18} />
                  </div>
                  <div>
                    <div className="contact-label">Phone</div>
                    <a href={profile.phoneHref} className="contact-val">
                      {profile.phone}
                    </a>
                  </div>
                </div>

                <div className="contact-row">
                  <div className="contact-icon">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <div className="contact-label">Location</div>
                    <div className="contact-val">{profile.location}</div>
                  </div>
                </div>

                <div className="contact-row">
                  <div className="contact-icon">
                    <LinkedInIcon size={18} />
                  </div>
                  <div>
                    <div className="contact-label">LinkedIn</div>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="contact-val"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                    >
                      {profile.linkedinLabel}
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </div>

              <form className="contact-form" onSubmit={handleContactSubmit}>
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="name">Name</label>
                    <input
                      id="name"
                      type="text"
                      required
                      maxLength={100}
                      placeholder="Your name"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="email">Email</label>
                    <input
                      id="email"
                      type="email"
                      required
                      maxLength={160}
                      placeholder="you@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    type="text"
                    required
                    maxLength={150}
                    placeholder="Role / Collaboration / Security Inquiry"
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    maxLength={2000}
                    placeholder="Write your message here (min. 10 characters)..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn-cream" disabled={submitting}>
                  <Send size={14} />
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>

                {formFeedback && (
                  <div className={`form-status ${formFeedback.type}`} role="status">
                    {formFeedback.text}
                  </div>
                )}
              </form>
            </div>

            <footer className="footer">
              © {new Date().getFullYear()} {profile.fullName} · Cybersecurity &amp; AI Portfolio
            </footer>
          </div>
        </section>
      </main>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close modal"
              onClick={() => setSelectedProject(null)}
            >
              <X size={18} />
            </button>

            <div className="modal-image">
              <PhotoSlot
                src={selectedProject.photoPath}
                alt={selectedProject.title}
                label={selectedProject.category.toUpperCase()}
              />
            </div>

            <div className="showcase-cat">{selectedProject.category}</div>
            <h3 id="modal-project-title" className="big-heading" style={{ fontSize: '1.7rem' }}>
              {selectedProject.title}
            </h3>
            <p className="showcase-desc" style={{ marginBottom: '1rem' }}>
              {selectedProject.summary}
            </p>
            <ul className="exp-list">
              {selectedProject.details.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <div className="tags-row">
              {selectedProject.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
