import { useState } from 'react';
import {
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
  Terminal,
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
  gallery,
  profile,
  projects,
  skillGroups,
  stats,
} from './data/portfolio';
import { PhotoSlot } from './components/PhotoSlot';
import { CyberBackground } from './components/CyberBackground';
import { submitContactMessage } from './lib/firebase';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#credentials', label: 'Credentials' },
  { href: '#contact', label: 'Contact' },
];

const categories = ['All', 'AI & Security', 'IoT Security', 'Machine Learning'];

function LinkedInIcon({ size = 16, color = 'currentColor' }) {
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
      {/* Navbar */}
      <header className="navbar">
        <div className="container">
          <div className="navbar-inner">
            <a href="#top" className="brand">
              <Terminal size={18} className="brand-icon" />
              {profile.shortBrand} <span>// SEC</span>
            </a>

            <nav aria-label="Primary navigation">
              <ul className="nav-links">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              type="button"
              className="menu-toggle"
              aria-label="Toggle menu"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="hero">
          <div className="container">
            <div className="hero-grid">
              <div>
                <div className="status-pill">
                  <span className="pulse-dot" />
                  Available for Cybersecurity &amp; AI Roles
                </div>

                <h1 className="hero-title">
                  {profile.fullName.split(' ')[0]}{' '}
                  <span className="gradient-text">
                    {profile.fullName.split(' ').slice(1).join(' ')}
                  </span>
                </h1>

                <p className="hero-role">{profile.role}</p>

                <p className="hero-summary">{profile.summary}</p>

                <div className="hero-actions">
                  <a href="#projects" className="btn btn-primary">
                    Explore Projects
                  </a>
                  <a href="#contact" className="btn btn-secondary">
                    Get in Touch
                  </a>
                </div>

                <div className="hero-meta">
                  <span className="hero-meta-item">
                    <MapPin size={15} color="#10b981" />
                    {profile.location}
                  </span>
                  <span className="hero-meta-item">
                    <Phone size={15} color="#10b981" />
                    <a href={profile.phoneHref}>{profile.phone}</a>
                  </span>
                  <span className="hero-meta-item">
                    <LinkedInIcon size={15} color="#10b981" />
                    <a href={profile.linkedin} target="_blank" rel="noreferrer">
                      LinkedIn Profile
                    </a>
                  </span>
                </div>
              </div>

              <div className="hero-photo-wrapper">
                <div className="hero-photo-frame">
                  <div className="hero-photo-inner">
                    <PhotoSlot
                      src={profile.profilePhotoPath}
                      alt={profile.fullName}
                      label="PORTRAIT SLOT"
                      variant="portrait"
                      objectPosition="center top"
                    />
                  </div>
                  <div className="hero-floating-badge">
                    <ShieldCheck size={15} />
                    NEGD · MeitY Alumni
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Strip */}
            <div id="about" className="stats-grid">
              {stats.map((item) => (
                <div key={item.label} className="card stat-card">
                  <div className="stat-value">{item.value}</div>
                  <div className="stat-label">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-kicker">
                <Terminal size={14} /> 01 / Experience
              </div>
              <h2 className="section-title">Work Experience</h2>
              <p className="section-subtitle">
                Hands-on national e-governance cybersecurity and AI agent engineering experience.
              </p>
            </div>

            {experiences.map((exp) => (
              <article key={exp.role} className="card experience-card">
                <div>
                  <div className="exp-header">
                    <div>
                      <h3 className="exp-role">{exp.role}</h3>
                      <div className="exp-org">{exp.organization}</div>
                    </div>
                    <span className="exp-period">{exp.period}</span>
                  </div>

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

                <div className="exp-photo-box">
                  <PhotoSlot
                    src={exp.photoPath}
                    alt={`${exp.role} at ${exp.organization}`}
                    label="EXPERIENCE PHOTO"
                    objectPosition="center top"
                  />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-kicker">
                <Terminal size={14} /> 02 / Projects
              </div>
              <h2 className="section-title">Featured Projects</h2>
              <p className="section-subtitle">
                AI security automation, IoT threat analysis, and deep learning builds. Click any card for details.
              </p>
            </div>

            <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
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
                  className="card project-card"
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
                    <div className="tags-row">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="tag tag-cyan">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-kicker">
                <Terminal size={14} /> 03 / Arsenal
              </div>
              <h2 className="section-title">Technical Skills</h2>
              <p className="section-subtitle">
                Offensive security capabilities paired with modern LLM and software engineering foundations.
              </p>
            </div>

            <div className="skills-grid">
              {skillGroups.map((group) => (
                <div key={group.title} className="card">
                  <div className="skill-group-header">
                    <div className="skill-icon">{renderSkillIcon(group.icon)}</div>
                    <h3 className="skill-group-title">{group.title}</h3>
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

        {/* Education, Certifications & Achievements */}
        <section id="credentials" className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-kicker">
                <Terminal size={14} /> 04 / Credentials
              </div>
              <h2 className="section-title">Education, Certifications &amp; Honors</h2>
            </div>

            <div className="two-col-grid">
              <div className="card">
                <div className="skill-group-header">
                  <div className="skill-icon">
                    <GraduationCap size={18} />
                  </div>
                  <h3 className="skill-group-title">Education</h3>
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
                <div className="card">
                  <div className="skill-group-header">
                    <div className="skill-icon">
                      <Award size={18} />
                    </div>
                    <h3 className="skill-group-title">Certifications</h3>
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

                <div className="card">
                  <div className="skill-group-header">
                    <div className="skill-icon">
                      <Trophy size={18} />
                    </div>
                    <h3 className="skill-group-title">Achievements &amp; Activities</h3>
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

        {/* Gallery Section */}
        <section id="gallery" className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-kicker">
                <Terminal size={14} /> 05 / Gallery
              </div>
              <h2 className="section-title">Beyond the Terminal</h2>
              <p className="section-subtitle">
                Moments outside security research, labs, and codebases.
              </p>
            </div>

            <div className="gallery-grid">
              {gallery.map((photo) => (
                <figure key={photo.src} className="card gallery-card">
                  <div className="gallery-frame">
                    <PhotoSlot
                      src={photo.src}
                      alt={photo.alt}
                      label={photo.tag}
                      objectPosition={photo.objectPosition}
                    />
                  </div>
                  <figcaption className="gallery-caption">
                    <span className="gallery-tag">{photo.tag}</span>
                    <span>{photo.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-kicker">
                <Terminal size={14} /> 06 / Contact
              </div>
              <h2 className="section-title">Get in Touch</h2>
              <p className="section-subtitle">
                Interested in collaborating on cybersecurity research, AI security agents, or full-time opportunities? Send a message.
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

              <form className="card" onSubmit={handleContactSubmit}>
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

                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  <Send size={16} />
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
                hint={`Add public/photos/${selectedProject.photoHint}`}
              />
            </div>

            <div className="project-category">{selectedProject.category}</div>
            <h3 id="modal-project-title" className="exp-role" style={{ marginBottom: '0.75rem' }}>
              {selectedProject.title}
            </h3>
            <p className="hero-summary" style={{ marginBottom: '1rem' }}>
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

      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} {profile.fullName} · Built with React, Vite &amp; Firebase
        </div>
      </footer>
    </>
  );
}

export default App;
