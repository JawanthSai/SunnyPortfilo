import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Check,
  Copy,
  GraduationCap,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import { profile, projects, skillGroups, workTabs } from './data/portfolio';
import { submitContactMessage } from './lib/firebase';

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.14 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export function App() {
  useReveal();

  const [scrollY, setScrollY] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [copied, setCopied] = useState(false);

  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY || 0);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const negd = workTabs[0];
  const eduTab = workTabs[1];
  const certsTab = workTabs[2];

  function copyPhone() {
    navigator.clipboard?.writeText(profile.phone);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFeedback(null);

    if (
      formState.name.trim().length < 2 ||
      formState.subject.trim().length < 2 ||
      formState.message.trim().length < 10
    ) {
      setFeedback('Please complete all fields (message min. 10 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitContactMessage(formState);
      if (res === 'saved') {
        setFeedback('Message sent securely to Firebase Firestore.');
        setFormState({ name: '', email: '', subject: '', message: '' });
      } else {
        setFeedback('Connect .env.local with your SUNNY Firebase keys to enable live submissions.');
      }
    } catch {
      setFeedback('Could not send message right now. Please try LinkedIn or phone.');
    } finally {
      setSubmitting(false);
    }
  }

  const parallaxOffset = Math.min(scrollY * 0.08, 42);

  return (
    <>
      {/* TOP NAV */}
      <header className="ed-nav">
        <a href="#top" className="ed-brand">
          SUNNY <span>/ SEC</span>
        </a>

        <nav className="ed-nav-links" aria-label="Primary">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#credentials">Credentials</a>
          <a href="#contact" className="pill-dark">
            Contact
          </a>
        </nav>
      </header>

      <main id="top">
        {/* 01 HERO — Split Display Wordmark Behind Centered Portrait */}
        <section className="ed-hero">
          <div className="ed-hero-eyebrow">
            <span>CYBERSECURITY &amp; AI ENGINEER</span>
            <span>{profile.location.toUpperCase()}</span>
          </div>

          <div className="ed-hero-stage">
            <div
              className="ed-hero-wordmark"
              style={{ transform: `translateY(${parallaxOffset * 0.45}px)` }}
            >
              <span>CYBER</span>
              <span className="accent-word">AI LAB</span>
            </div>

            <div
              className="ed-hero-centerpiece"
              style={{ transform: `translateY(${-parallaxOffset * 0.55}px)` }}
            >
              <img src={profile.profilePhotoPath} alt={profile.fullName} />
            </div>
          </div>

          <div className="ed-hero-bottom">
            <div className="ed-hero-copy">
              <h1 className="ed-hero-name">{profile.fullName}</h1>
              <p>
                B.Tech. Cybersecurity graduate (8.21 CGPA) building LLM-powered security agents,
                penetration testing automation, and OSINT workflows.
              </p>
              <div className="ed-hero-actions">
                <a href="#projects" className="pill-dark">
                  Explore Builds <ArrowUpRight size={14} />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-ghost"
                >
                  LinkedIn <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <a href="#experience" className="ed-scroll-hint">
              Scroll to explore <ArrowDown size={14} />
            </a>
          </div>
        </section>

        {/* 02 EXPERIENCE / STORY */}
        <section id="experience" className="ed-story">
          <div className="container">
            <div className="ed-story-banner reveal">
              <div className="ed-story-kicker">01 / Experience</div>
              <h2 className="ed-big-display">
                DEFEND <span className="copper">&amp;</span> AUTOMATE
              </h2>
            </div>

            <div className="ed-story-grid reveal">
              <div className="ed-story-photo">
                <img src={negd.photoPath} alt={negd.organization} />
              </div>

              <div>
                <span className="ed-role-tag">{negd.period}</span>
                <h3 className="ed-story-role">{negd.role}</h3>
                <p className="ed-story-org">{negd.organization}</p>

                <ul className="ed-story-list">
                  {negd.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>

                <a href="#projects" className="pill-dark">
                  See Featured Projects <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <div className="ed-stat-strip reveal">
              <div>
                <div className="ed-stat-val">6 MOS</div>
                <div className="ed-stat-label">NEGD / MeitY Internship</div>
              </div>
              <div>
                <div className="ed-stat-val">8.21</div>
                <div className="ed-stat-label">B.Tech. CGPA</div>
              </div>
              <div>
                <div className="ed-stat-val">05+</div>
                <div className="ed-stat-label">AI, IoT &amp; Sec Builds</div>
              </div>
              <div>
                <div className="ed-stat-val">1ST</div>
                <div className="ed-stat-label">IBM Symposium Prize</div>
              </div>
            </div>
          </div>
        </section>

        {/* 03 PROJECTS — Warm Product-Card Grid (inspired by FIND YOUR CUP) */}
        <section id="projects" className="ed-projects">
          <div className="container">
            <div className="ed-projects-head reveal">
              <div className="ed-story-kicker">02 / Selected Work</div>
              <h2 className="ed-projects-title">
                FIND YOUR <span>BUILD</span>
              </h2>
              <p style={{ color: 'var(--ink-soft)', margin: 0 }}>
                AI security automation, IoT threat analysis, and deep learning systems. Click any
                card to inspect the full case study.
              </p>
            </div>

            <div className="ed-cards-grid">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="ed-proj-card reveal"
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
                  <div className="ed-proj-img-wrap">
                    <img src={project.photoPath} alt={project.title} />
                    <span className="ed-proj-badge">{project.index}</span>
                  </div>
                  <h3 className="ed-proj-title">{project.title}</h3>
                  <p className="ed-proj-desc">{project.summary}</p>
                  <div className="ed-proj-foot">
                    <span className="ed-proj-cat">{project.category}</span>
                    <span className="pill-dark" style={{ padding: '0.45rem 0.95rem', fontSize: '0.72rem' }}>
                      Case Study <ArrowUpRight size={13} />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 04 CREDENTIALS & SKILLS */}
        <section id="credentials" className="ed-creds">
          <div className="container">
            <div className="reveal">
              <div className="ed-story-kicker">03 / Background</div>
              <h2 className="ed-big-display">
                SKILLS <span className="copper">&amp;</span> HONORS
              </h2>
            </div>

            <div className="ed-creds-grid reveal">
              <div className="ed-cred-card">
                <h3>
                  <GraduationCap size={20} color="#a65732" /> Education
                </h3>
                {eduTab.bullets.map((line, i) => (
                  <div key={i} className="ed-cred-item">
                    {line}
                  </div>
                ))}
              </div>

              <div className="ed-cred-card">
                <h3>
                  <Award size={20} color="#a65732" /> Certifications &amp; Awards
                </h3>
                {certsTab.bullets.map((line, i) => (
                  <div key={i} className="ed-cred-item">
                    {line}
                  </div>
                ))}
              </div>

              <div className="ed-cred-card">
                <h3>
                  <ShieldCheck size={20} color="#a65732" /> Technical Arsenal
                </h3>
                {skillGroups.map((g) => (
                  <div key={g.title} className="ed-cred-item">
                    <strong>{g.title}</strong>
                    {g.items}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 05 CONTACT */}
        <section id="contact" className="ed-contact">
          <div className="container">
            <div className="ed-contact-grid reveal">
              <div>
                <div className="ed-story-kicker">04 / Contact</div>
                <h2 className="ed-big-display" style={{ marginBottom: '1rem' }}>
                  LET&apos;S <span className="copper">TALK</span>
                </h2>
                <p style={{ color: 'var(--ink-soft)', maxWidth: 420 }}>
                  Open to cybersecurity engineering, AI security agent development, and penetration
                  testing opportunities.
                </p>

                <button type="button" className="ed-contact-phone" onClick={copyPhone}>
                  {profile.phone}
                </button>

                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                  <button type="button" className="pill-ghost" onClick={copyPhone}>
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? 'Copied' : 'Copy Number'}
                  </button>
                  <a href={profile.phoneHref} className="pill-ghost">
                    <Phone size={14} /> Call
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="pill-ghost"
                  >
                    LinkedIn <ArrowUpRight size={14} />
                  </a>
                </div>

                <p
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    color: 'var(--muted)',
                    fontSize: '0.88rem',
                    marginTop: '1.5rem',
                  }}
                >
                  <MapPin size={15} color="#a65732" /> {profile.location}
                </p>
              </div>

              <form className="ed-contact-form" onSubmit={handleSubmit}>
                <div className="ed-row-2">
                  <div className="ed-field">
                    <label htmlFor="ed-name">Name</label>
                    <input
                      id="ed-name"
                      type="text"
                      required
                      maxLength={100}
                      placeholder="Your name"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    />
                  </div>
                  <div className="ed-field">
                    <label htmlFor="ed-email">Email</label>
                    <input
                      id="ed-email"
                      type="email"
                      required
                      maxLength={160}
                      placeholder="you@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="ed-field">
                  <label htmlFor="ed-subject">Subject</label>
                  <input
                    id="ed-subject"
                    type="text"
                    required
                    maxLength={150}
                    placeholder="Role / Collaboration"
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  />
                </div>

                <div className="ed-field">
                  <label htmlFor="ed-message">Message</label>
                  <textarea
                    id="ed-message"
                    rows={4}
                    required
                    maxLength={2000}
                    placeholder="Write your message (min. 10 characters)..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="pill-dark" disabled={submitting}>
                  <Send size={14} /> {submitting ? 'Sending...' : 'Send Message'}
                </button>

                {feedback && <div className="ed-form-note">{feedback}</div>}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* PROJECT MODAL */}
      {selectedProject && (
        <div className="ed-modal-bg" onClick={() => setSelectedProject(null)}>
          <div className="ed-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <button
              type="button"
              className="ed-modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            <img
              src={selectedProject.photoPath}
              alt={selectedProject.title}
              className="ed-modal-img"
            />
            <span className="ed-role-tag">{selectedProject.category}</span>
            <h3 className="ed-story-role" style={{ marginBottom: '0.65rem' }}>
              {selectedProject.title}
            </h3>
            <p style={{ color: 'var(--ink-soft)', margin: '0 0 1rem' }}>
              {selectedProject.summary}
            </p>
            <ul className="ed-story-list">
              {selectedProject.details.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--muted)', letterSpacing: '0.08em' }}>
              {selectedProject.tags.join('  /  ')}
            </div>
          </div>
        </div>
      )}

      <footer className="ed-footer">
        <span>© {new Date().getFullYear()} {profile.fullName}</span>
        <span>Built with React, Vite &amp; Firebase</span>
      </footer>
    </>
  );
}

export default App;
