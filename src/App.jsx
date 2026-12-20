import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  FolderKanban,
  Mail,
  Phone,
  Send,
  User,
  X,
} from 'lucide-react';
import { profile, projects, skillGroups, workTabs } from './data/portfolio';
import { AsciiOcean } from './components/AsciiOcean';
import { submitContactMessage } from './lib/firebase';

const VIEWS = ['home', 'work', 'projects', 'contact'];

function getInitialView() {
  const hash = window.location.hash.replace('#', '');
  return VIEWS.includes(hash) ? hash : 'home';
}

function LinkedInIcon({ size = 14 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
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

function useIstClock() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date()) + ' IST';
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 30000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export function App() {
  const [view, setView] = useState(getInitialView);
  const [activeWorkId, setActiveWorkId] = useState(workTabs[0].id);
  const [activeProjectId, setActiveProjectId] = useState(projects[0].id);
  const [modal, setModal] = useState(null); // null | 'about' | 'experience' | 'case-study' | 'contact-form'
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');
  const [cmdIndex, setCmdIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [formFeedback, setFormFeedback] = useState(null);

  const istTime = useIstClock();

  const activeWork = useMemo(
    () => workTabs.find((w) => w.id === activeWorkId) || workTabs[0],
    [activeWorkId]
  );

  const activeProject = useMemo(
    () => projects.find((p) => p.id === activeProjectId) || projects[0],
    [activeProjectId]
  );

  const navigate = (nextView) => {
    setView(nextView);
    window.history.replaceState(null, '', `#${nextView}`);
  };

  const commands = useMemo(
    () => [
      { id: 'home', label: 'Home', key: '0', action: () => navigate('home') },
      { id: 'work', label: 'Work & Credentials', key: '1', action: () => navigate('work') },
      { id: 'projects', label: 'Projects Showcase', key: '2', action: () => navigate('projects') },
      { id: 'contact', label: 'Contact', key: '3', action: () => navigate('contact') },
      { id: 'about', label: 'Open About Me', key: 'A', action: () => setModal('about') },
      {
        id: 'message',
        label: 'Send a Message (Firestore)',
        key: 'M',
        action: () => setModal('contact-form'),
      },
      {
        id: 'linkedin',
        label: 'Open LinkedIn Profile ↗',
        key: 'L',
        action: () => window.open(profile.linkedin, '_blank', 'noreferrer'),
      },
    ],
    []
  );

  const filteredCommands = useMemo(() => {
    const q = cmdQuery.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => c.label.toLowerCase().includes(q));
  }, [commands, cmdQuery]);

  // Global keyboard shortcuts (0, 1, 2, 3, Ctrl/Cmd+K, Esc)
  useEffect(() => {
    const onHashChange = () => setView(getInitialView());
    window.addEventListener('hashchange', onHashChange);

    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      const isInput = tag === 'INPUT' || tag === 'TEXTAREA';

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
        setCmdQuery('');
        setCmdIndex(0);
        return;
      }

      if (e.key === 'Escape') {
        if (cmdOpen) {
          setCmdOpen(false);
        } else if (modal) {
          setModal(null);
        }
        return;
      }

      if (cmdOpen) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          setCmdIndex((i) => (i + 1) % Math.max(1, filteredCommands.length));
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          setCmdIndex((i) => (i - 1 + filteredCommands.length) % Math.max(1, filteredCommands.length));
        } else if (e.key === 'Enter' && filteredCommands[cmdIndex]) {
          e.preventDefault();
          filteredCommands[cmdIndex].action();
          setCmdOpen(false);
        }
        return;
      }

      if (isInput || modal) return;

      if (e.key === '0') navigate('home');
      if (e.key === '1') navigate('work');
      if (e.key === '2') navigate('projects');
      if (e.key === '3') navigate('contact');
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [cmdOpen, modal, filteredCommands, cmdIndex]);

  function handleCopyPhone() {
    navigator.clipboard?.writeText(profile.phone);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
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
          text: 'Message saved securely to Firebase Firestore.',
        });
        setFormState({ name: '', email: '', subject: '', message: '' });
      } else {
        setFormFeedback({
          type: 'info',
          text: 'Add your SUNNY Firebase keys in .env.local to enable live submissions, or reach out via LinkedIn / phone.',
        });
      }
    } catch {
      setFormFeedback({
        type: 'error',
        text: 'Could not send message right now. Please try LinkedIn or phone.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="spa-shell">
      <div className="ambient-glow" aria-hidden="true" />

      {/* FIXED HEADER */}
      <header className="site-header">
        <button
          type="button"
          className="brand-monogram"
          onClick={() => navigate('home')}
          aria-label="Go to Home (shortcut 0)"
          title="Home (0)"
        >
          {profile.firstInitial.toLowerCase()}
        </button>

        <div className="header-right">
          <nav className="nav-pill" aria-label="Primary navigation">
            <button
              type="button"
              className={`nav-tab ${view === 'work' ? 'active' : ''}`}
              onClick={() => navigate('work')}
            >
              <span className="nav-tab-num">01</span> WORK
            </button>
            <button
              type="button"
              className={`nav-tab ${view === 'projects' ? 'active' : ''}`}
              onClick={() => navigate('projects')}
            >
              <span className="nav-tab-num">02</span> PROJECTS
            </button>
            <button
              type="button"
              className={`nav-tab ${view === 'contact' ? 'active' : ''}`}
              onClick={() => navigate('contact')}
            >
              <span className="nav-tab-num">03</span> CONTACT
            </button>
          </nav>

          <button
            type="button"
            className="cmd-keycap"
            onClick={() => {
              setCmdOpen(true);
              setCmdQuery('');
              setCmdIndex(0);
            }}
            aria-label="Open command palette"
          >
            CTRL K
          </button>
        </div>
      </header>

      {/* ACTIVE VIEW STAGE */}
      <main className="view-stage">
        {view === 'home' && (
          <section key="home" className="view-fade hero-view">
            <div className="hero-content">
              <h1 className="hero-name">{profile.fullName}</h1>
              <p className="hero-subtitle">{profile.role}</p>
              <p className="hero-bio">
                {profile.shortBioPrefix}
                <em>{profile.shortBioItalic1}</em>
                {profile.shortBioMid}
                <em>{profile.shortBioItalic2}</em>
                {profile.shortBioEnd}{' '}
                <button
                  type="button"
                  className="inline-accent-link"
                  onClick={() => setModal('about')}
                >
                  The longer story ↗
                </button>
              </p>

              <div className="hero-clock">
                {profile.location.toUpperCase()} · {istTime}
              </div>

              <div className="hero-links-stack">
                <div className="hero-links-row">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-action-link"
                  >
                    <LinkedInIcon size={14} /> LINKEDIN
                  </a>
                  <a href={profile.phoneHref} className="text-action-link">
                    <Phone size={14} /> PHONE
                  </a>
                  <button
                    type="button"
                    className="text-action-link"
                    onClick={() => setModal('contact-form')}
                  >
                    <Mail size={14} /> MESSAGE
                  </button>
                </div>

                <div className="hero-links-row">
                  <button
                    type="button"
                    className="text-action-link"
                    onClick={() => setModal('about')}
                  >
                    <User size={14} /> ABOUT ME
                  </button>
                  <button
                    type="button"
                    className="text-action-link"
                    onClick={() => navigate('work')}
                  >
                    <Briefcase size={14} /> EXPERIENCE
                  </button>
                  <button
                    type="button"
                    className="text-action-link"
                    onClick={() => navigate('projects')}
                  >
                    <FolderKanban size={14} /> PROJECTS
                  </button>
                </div>
              </div>
            </div>

            <AsciiOcean />
          </section>
        )}

        {view === 'work' && (
          <section key="work" className="view-fade">
            <div className="work-layout">
              <div>
                <h2 className="section-display-title">Work</h2>
                <div className="hairline-rule" />
                <div className="rail-list" role="tablist" aria-label="Experience tabs">
                  {workTabs.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={activeWork.id === item.id}
                      className={`rail-tab ${activeWork.id === item.id ? 'active' : ''}`}
                      onClick={() => setActiveWorkId(item.id)}
                    >
                      <span className="rail-tab-top">
                        <span className="rail-num">{item.index}</span>
                        <span>{item.acronym}</span>
                      </span>
                      <span className="rail-sub">{item.shortName}</span>
                    </button>
                  ))}
                </div>
              </div>

              <article className="glass-panel work-card">
                <div className="work-card-top">
                  <div>
                    <div className="ui-label muted-text">
                      {activeWork.period} / {activeWork.location}
                    </div>
                  </div>
                  <div className="work-kpi-block">
                    <div className="kpi-numeral">{activeWork.kpiValue}</div>
                    <div className="kpi-caption">{activeWork.kpiLabel}</div>
                  </div>
                </div>

                <h3 className="work-role-title">{activeWork.role}</h3>
                <p className="work-org-line">{activeWork.organization}</p>

                <ul className="dash-list">
                  {activeWork.bullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>

                <div className="work-card-footer">
                  <div className="stack-inline">
                    <span className="ui-label accent-text" style={{ marginRight: '0.6rem' }}>
                      STACK
                    </span>
                    {activeWork.stack}
                  </div>
                  <button
                    type="button"
                    className="accent-pill-btn"
                    onClick={() => setModal('experience')}
                  >
                    FULL EXPERIENCE <ArrowUpRight size={14} />
                  </button>
                </div>
              </article>
            </div>
          </section>
        )}

        {view === 'projects' && (
          <section key="projects" className="view-fade">
            <div className="projects-layout">
              <div>
                <h2 className="section-display-title">Projects</h2>
                <div className="hairline-rule" />
                <div className="rail-list" role="tablist" aria-label="Projects list">
                  {projects.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      role="tab"
                      aria-selected={activeProject.id === p.id}
                      className={`rail-tab ${activeProject.id === p.id ? 'active' : ''}`}
                      onClick={() => setActiveProjectId(p.id)}
                    >
                      <span className="rail-tab-top">
                        <span className="rail-num">{p.index}</span>
                        <span>{p.shortTitle}</span>
                      </span>
                      <span className="rail-sub">{p.category}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="project-center-col">
                <div className="project-center-top">
                  <span className="ui-label muted-text">{activeProject.category}</span>
                  <button
                    type="button"
                    className="accent-pill-btn"
                    onClick={() => setModal('case-study')}
                  >
                    EXPAND CASE STUDY <ArrowUpRight size={14} />
                  </button>
                </div>

                <div
                  className="project-preview-frame"
                  onClick={() => setModal('case-study')}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setModal('case-study');
                    }
                  }}
                >
                  <img src={activeProject.photoPath} alt={activeProject.title} />
                  <span className="preview-index-badge">{activeProject.index}</span>
                </div>
              </div>

              <div className="project-right-col">
                <h3 className="work-role-title">{activeProject.title}</h3>
                <p className="project-summary-text">{activeProject.summary}</p>

                <div className="project-kpi-row">
                  {activeProject.kpis.map((kpi) => (
                    <div key={kpi.label}>
                      <div className="kpi-numeral" style={{ fontSize: '1.95rem' }}>
                        {kpi.value}
                      </div>
                      <div className="kpi-caption">{kpi.label}</div>
                    </div>
                  ))}
                </div>

                <div className="project-stack-line">
                  {activeProject.tags.join('  /  ')}
                </div>
              </div>
            </div>
          </section>
        )}

        {view === 'contact' && (
          <section key="contact" className="view-fade">
            <div className="contact-layout">
              <h2 className="section-display-title">Contact</h2>
              <div className="hairline-rule" />

              <div className="glass-panel contact-card">
                <p className="contact-intro">
                  Open to cybersecurity engineering, AI security agents, and penetration testing roles. Click below to copy the phone number or send a message.
                </p>

                <button type="button" className="big-copy-btn" onClick={handleCopyPhone}>
                  <div>{profile.phoneLine1}</div>
                  <div>{profile.phoneLine2}</div>
                </button>

                <div className="contact-meta-row">
                  <button type="button" className="text-action-link" onClick={handleCopyPhone}>
                    {copied ? <Check size={14} color="#8b8bff" /> : <Copy size={14} />}
                    {copied ? 'COPIED TO CLIPBOARD' : 'COPY NUMBER'}
                  </button>
                  <button
                    type="button"
                    className="accent-pill-btn"
                    onClick={() => setModal('contact-form')}
                  >
                    WRITE A MESSAGE <ArrowUpRight size={14} />
                  </button>
                </div>

                <div className="contact-divider" />

                <div className="hero-links-row">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-action-link"
                  >
                    <LinkedInIcon size={14} /> LINKEDIN ↗
                  </a>
                  <a href={profile.phoneHref} className="text-action-link">
                    <Phone size={14} /> CALL DIRECT
                  </a>
                  <span className="ui-label muted-text">{profile.location}</span>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* FIXED FOOTER */}
      <footer className="site-footer">
        <div className="footer-left">
          <span>© {new Date().getFullYear()} {profile.fullName.toUpperCase()}</span>
          <span>NEGD · MEITY ALUMNI</span>
          <button
            type="button"
            className="footer-dot-link text-action-link"
            style={{ fontSize: '0.76rem' }}
            onClick={() => navigate('contact')}
          >
            <span className="footer-dot" /> OPEN TO CYBERSECURITY &amp; AI ROLES
          </button>
        </div>
        <span>{profile.location.toUpperCase()} · {istTime}</span>
      </footer>

      {/* ABOUT ME MODAL */}
      {modal === 'about' && (
        <div className="modal-scrim" onClick={() => setModal(null)}>
          <div className="modal-glass" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <div className="modal-head">
              <div>
                <div className="ui-label muted-text">{profile.fullName}</div>
                <h2 className="modal-title-accent">About me</h2>
                <div className="ui-label muted-text">
                  {profile.role} / {profile.location}
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="ghost-pill-btn" onClick={() => setModal(null)}>
                  CLOSE ESC
                </button>
              </div>
            </div>

            <img src={profile.profilePhotoPath} alt={profile.fullName} className="modal-portrait" />

            {profile.aboutParagraphs.map((para, idx) => (
              <p key={idx} className={`modal-prose ${idx === 0 ? 'lead' : ''}`}>
                {para}
              </p>
            ))}

            <div className="ui-label accent-text" style={{ margin: '1.25rem 0 0.6rem' }}>
              I CARE DEEPLY ABOUT:
            </div>
            <ul className="dash-list">
              {profile.focusAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>

            <div className="ui-label accent-text" style={{ margin: '1.25rem 0 0.6rem' }}>
              TECHNICAL ARSENAL:
            </div>
            <ul className="dash-list">
              {skillGroups.map((g) => (
                <li key={g.title}>
                  <strong>{g.title}:</strong> {g.items}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* FULL EXPERIENCE MODAL */}
      {modal === 'experience' && (
        <div className="modal-scrim" onClick={() => setModal(null)}>
          <div className="modal-glass" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <div className="modal-head">
              <div>
                <div className="ui-label accent-text">
                  {activeWork.period} / {activeWork.location}
                </div>
                <h2 className="modal-title-plain">{activeWork.organization}</h2>
                <div className="ui-label muted-text">{activeWork.role}</div>
              </div>
              <button type="button" className="ghost-pill-btn" onClick={() => setModal(null)}>
                CLOSE ESC
              </button>
            </div>

            {activeWork.photoPath && (
              <img
                src={activeWork.photoPath}
                alt={activeWork.organization}
                className="modal-exp-photo"
              />
            )}

            <div className="ui-label accent-text" style={{ marginBottom: '0.5rem' }}>
              OVERVIEW
            </div>
            <p className="modal-prose lead">{activeWork.overview}</p>

            <ul className="dash-list">
              {activeWork.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>

            <div className="stack-inline">
              <span className="ui-label accent-text" style={{ marginRight: '0.6rem' }}>
                STACK
              </span>
              {activeWork.stack}
            </div>
          </div>
        </div>
      )}

      {/* PROJECT CASE STUDY MODAL */}
      {modal === 'case-study' && (
        <div className="modal-scrim" onClick={() => setModal(null)}>
          <div className="modal-glass" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <div className="modal-head">
              <div>
                <div className="ui-label accent-text">
                  {activeProject.index} / {activeProject.category}
                </div>
                <h2 className="modal-title-plain">{activeProject.title}</h2>
              </div>
              <button type="button" className="ghost-pill-btn" onClick={() => setModal(null)}>
                CLOSE ESC
              </button>
            </div>

            <img
              src={activeProject.photoPath}
              alt={activeProject.title}
              className="modal-exp-photo"
            />

            <p className="modal-prose lead">{activeProject.summary}</p>
            <ul className="dash-list">
              {activeProject.details.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>

            <div className="project-stack-line">{activeProject.tags.join('  /  ')}</div>
          </div>
        </div>
      )}

      {/* CONTACT FORM MODAL (Firestore-wired) */}
      {modal === 'contact-form' && (
        <div className="modal-scrim" onClick={() => setModal(null)}>
          <div className="modal-glass" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <div className="modal-head">
              <div>
                <div className="ui-label accent-text">FIREBASE // FIRESTORE</div>
                <h2 className="modal-title-accent">Write a message</h2>
              </div>
              <button type="button" className="ghost-pill-btn" onClick={() => setModal(null)}>
                <X size={13} /> CLOSE
              </button>
            </div>

            <form onSubmit={handleContactSubmit}>
              <div className="form-row-2">
                <div className="field-group">
                  <label htmlFor="c-name">Name</label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    maxLength={100}
                    placeholder="Your name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="c-email">Email</label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    maxLength={160}
                    placeholder="you@example.com"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="c-subject">Subject</label>
                <input
                  id="c-subject"
                  type="text"
                  required
                  maxLength={150}
                  placeholder="Role / Collaboration"
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                />
              </div>

              <div className="field-group">
                <label htmlFor="c-message">Message</label>
                <textarea
                  id="c-message"
                  rows={4}
                  required
                  maxLength={2000}
                  placeholder="Write your message (min. 10 characters)..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                />
              </div>

              <button type="submit" className="accent-pill-btn" disabled={submitting}>
                <Send size={14} /> {submitting ? 'SENDING...' : 'SEND MESSAGE'}
              </button>

              {formFeedback && (
                <div className={`form-msg ${formFeedback.type === 'error' ? 'error' : ''}`}>
                  {formFeedback.text}
                </div>
              )}
            </form>
          </div>
        </div>
      )}

      {/* CTRL+K COMMAND PALETTE */}
      {cmdOpen && (
        <div className="modal-scrim" onClick={() => setCmdOpen(false)}>
          <div className="cmd-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '1.05rem' }}>
              Command palette
            </div>
            <input
              type="text"
              autoFocus
              className="cmd-input"
              placeholder="Type a command or search..."
              value={cmdQuery}
              onChange={(e) => {
                setCmdQuery(e.target.value);
                setCmdIndex(0);
              }}
            />

            <div className="ui-label accent-text" style={{ marginBottom: '0.4rem', fontSize: '0.72rem' }}>
              NAVIGATE
            </div>
            <div className="cmd-list">
              {filteredCommands.map((cmd, idx) => (
                <button
                  key={cmd.id}
                  type="button"
                  className={`cmd-item ${idx === cmdIndex ? 'selected' : ''}`}
                  onMouseEnter={() => setCmdIndex(idx)}
                  onClick={() => {
                    cmd.action();
                    setCmdOpen(false);
                  }}
                >
                  <span>{cmd.label}</span>
                  <span className="ui-label muted-text">{cmd.key}</span>
                </button>
              ))}
            </div>

            <div className="cmd-hints">
              <span>↑↓ NAVIGATE</span>
              <span>ENTER SELECT</span>
              <span>ESC CLOSE</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
