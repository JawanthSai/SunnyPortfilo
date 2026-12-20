import { useState } from 'react';
import {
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
  const [selectedProject, setSelectedProject] = useState(null);

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [formFeedback, setFormFeedback] = useState(null);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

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
          text: 'Firebase config (.env.local) is not connected yet. Add your SUNNY project web keys to enable live submissions, or reach out directly via LinkedIn or phone.',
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

  return (
    <>
      <CyberBackground />
      <MouseGlow />

      {/* Minimal Editorial Navbar */}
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
                Get in Touch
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
              Get in Touch
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Band 1: Editorial Hero (Centered Portrait + Giant Background Typography) */}
        <section className="editorial-hero">
          <div className="container">
            <div className="hero-stage">
              <div className="hero-big-type" aria-hidden="true">
                <span className="hero-big-word">BUILD</span>
                <span className="hero-big-word">DEFEND</span>
              </div>

              {/* Left Intro Copy */}
              <div className="hero-left-info">
                <div className="hero-kicker">Cybersecurity · AI Agents</div>
                <h1 className="hero-name">{profile.fullName}</h1>
                <p className="hero-desc">{profile.summary}</p>
                <div className="hero-cta-row">
                  <a href="#projects" className="btn btn-dark">
                    View Projects <ArrowRight size={15} />
                  </a>
                  <a href="#experience" className="btn btn-outline">
                    Experience
                  </a>
                </div>
              </div>

              {/* Center Formal Portrait */}
              <div className="hero-portrait-center">
                <div className="portrait-card">
                  <PhotoSlot
                    src={profile.profilePhotoPath}
                    alt={profile.fullName}
                    label="PORTRAIT"
                    variant="portrait"
                    objectPosition="center top"
                  />
                </div>
              </div>

              {/* Right Quick Meta */}
              <div className="hero-right-info">
                <span className="hero-role-pill">Open to Roles</span>
                <div className="hero-meta-list">
                  <span className="hero-meta-item">
                    {profile.location}
                    <MapPin size={14} color="#9c563f" />
                  </span>
                  <span className="hero-meta-item">
                    <a href={profile.phoneHref}>{profile.phone}</a>
                    <Phone size={14} color="#9c563f" />
                  </span>
                  <span className="hero-meta-item">
                    <a href={profile.linkedin} target="_blank" rel="noreferrer">
                      LinkedIn Profile
                    </a>
                    <LinkedInIcon size={14} color="#9c563f" />
                  </span>
                </div>
              </div>
            </div>

            {/* Stats Bar */}
            <div className="hero-stats-bar">
              {stats.map((item) => (
                <div key={item.label} className="stat-pill-card">
                  <div className="stat-value">{item.value}</div>
                  <div className="stat-label">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Band 2: Experience Showcase */}
        <section id="experience" className="section band-soft">
          <div className="container">
            <div className="editorial-section-head">
              <span className="kicker-mono">01 / Experience</span>
              <h2 className="editorial-title">Field Experience</h2>
              <p className="editorial-subtitle">
                Building AI-powered security automation and OSINT tooling for national e-governance initiatives.
              </p>
            </div>

            {experiences.map((exp) => (
              <article key={exp.role} className="exp-showcase">
                <span className="exp-bg-word" aria-hidden="true">
                  NEGD
                </span>

                <div>
                  <h3 className="exp-role">{exp.role}</h3>
                  <div className="exp-org">{exp.organization}</div>
                  <span className="exp-period">{exp.period}</span>

                  <ul className="exp-list">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="tags-row">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="tag tag-accent">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="exp-photo-frame">
                  <PhotoSlot
                    src={exp.photoPath}
                    alt={`${exp.role} at ${exp.organization}`}
                    label="EXPERIENCE"
                    objectPosition="center top"
                  />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Band 3: Projects ("FIND YOUR CUP" editorial card grid) */}
        <section id="projects" className="section">
          <div className="container">
            <div className="editorial-section-head">
              <span className="kicker-mono">02 / Selected Work</span>
              <h2 className="editorial-title">
                Explore My
                <br />
                Projects
              </h2>
              <p className="editorial-subtitle">
                AI security agents, deep learning diagnostics, IoT defense, and climate forecasting.
              </p>
            </div>

            <div className="filter-bar" role="tablist" aria-label="Filter projects">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="projects-grid">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="project-card"
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`View details for ${project.title}`}
                >
                  <div className="project-thumb">
                    <PhotoSlot
                      src={project.photoPath}
                      alt={project.title}
                      label={project.category.toUpperCase()}
                    />
                  </div>
                  <div className="project-body">
                    <div className="project-category">{project.category}</div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-desc">{project.summary}</p>
                    <div className="tags-row" style={{ marginBottom: '1rem' }}>
                      {project.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="project-card-foot">
                      <span>View Case Details</span>
                      <ArrowRight size={15} color="#9c563f" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Band 4: Skills & Arsenal */}
        <section id="skills" className="section band-soft">
          <div className="container">
            <div className="editorial-section-head">
              <span className="kicker-mono">03 / Capabilities</span>
              <h2 className="editorial-title">Technical Arsenal</h2>
              <p className="editorial-subtitle">
                Offensive cybersecurity fundamentals paired with LLM agent development.
              </p>
            </div>

            <div className="skills-grid">
              {skillGroups.map((group) => (
                <div key={group.title} className="editorial-card">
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

        {/* Band 5: Education, Certifications & Achievements */}
        <section id="credentials" className="section">
          <div className="container">
            <div className="editorial-section-head">
              <span className="kicker-mono">04 / Background</span>
              <h2 className="editorial-title">Credentials &amp; Honors</h2>
            </div>

            <div className="two-col-grid">
              <div className="editorial-card">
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

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div className="editorial-card">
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

                <div className="editorial-card">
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

        {/* Band 6: Contact */}
        <section id="contact" className="section band-soft">
          <div className="container">
            <div className="editorial-section-head">
              <span className="kicker-mono">05 / Connect</span>
              <h2 className="editorial-title">Let&apos;s Work Together</h2>
              <p className="editorial-subtitle">
                Reach out for cybersecurity roles, AI agent collaborations, or research discussions.
              </p>
            </div>

            <div className="contact-grid">
              <div>
                <div className="contact-item">
                  <div className="contact-item-icon">
                    <Phone size={18} />
                  </div>
                  <div>
                    <div className="contact-item-label">Phone</div>
                    <a href={profile.phoneHref} className="contact-item-value">
                      {profile.phone}
                    </a>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-item-icon">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <div className="contact-item-label">Location</div>
                    <div className="contact-item-value">{profile.location}</div>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-item-icon">
                    <LinkedInIcon size={18} />
                  </div>
                  <div>
                    <div className="contact-item-label">LinkedIn</div>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="contact-item-value"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                    >
                      {profile.linkedinLabel}
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </div>

              <form className="editorial-card" onSubmit={handleContactSubmit}>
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

                <button type="submit" className="btn btn-dark" disabled={submitting}>
                  <Send size={15} />
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>

                {formFeedback && (
                  <div className={`form-status ${formFeedback.type}`} role="status">
                    {formFeedback.text}
                  </div>
                )}
              </form>
            </div>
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

            <div className="project-category">{selectedProject.category}</div>
            <h3 id="modal-project-title" className="exp-role" style={{ marginBottom: '0.65rem' }}>
              {selectedProject.title}
            </h3>
            <p className="hero-desc" style={{ marginBottom: '1rem' }}>
              {selectedProject.summary}
            </p>
            <ul className="exp-list">
              {selectedProject.details.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <div className="tags-row">
              {selectedProject.tags.map((tag) => (
                <span key={tag} className="tag tag-accent">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} {profile.fullName} · Cybersecurity &amp; AI Portfolio
        </div>
      </footer>
    </>
  );
}

export default App;
