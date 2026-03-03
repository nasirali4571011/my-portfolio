import { useEffect, useRef, useState } from 'react';
import './Home.css';
import profileImg from '../assets/profile.jpg';  // DELETE THIS LINE

// ─── Data ────────────────────────────────────────────────────
const PROJECTS = [
  {
    id: 1,
    title: 'Service Business Landing Page',
    category: 'Local Business',
    description: 'A conversion-focused website for a home cleaning service. Mobile-first design, contact form with email integration, and Google Maps embed.',
    tags: ['React', 'Node.js', 'Nodemailer'],
    result: 'Structured for lead capture and local SEO',
    link: '#',
    color: '#e8f4f0',
    accent: '#2d7a5f',
  },
  {
    id: 2,
    title: 'Creator Link-in-Bio Page',
    category: 'Creator Economy',
    description: 'A clean, fast personal hub for a content creator — links, social proof, and one clear CTA. Built to load in under 1 second.',
    tags: ['React', 'Vite', 'CSS'],
    result: 'Sub-1s load time, fully responsive',
    link: '#',
    color: '#f0f0f8',
    accent: '#4a4ab8',
  },
  {
    id: 3,
    title: 'Booking System for Freelancer',
    category: 'Service Business',
    description: 'A simple appointment booking flow for a photography studio — calendar integration, confirmation emails, and an admin view.',
    tags: ['React', 'Express', 'MongoDB'],
    result: 'Replaced manual DMs with structured bookings',
    link: '#',
    color: '#fdf0e8',
    accent: '#b85a20',
  },
];

const SERVICES = [
  {
    icon: '◻',
    title: 'Landing Pages',
    desc: 'A single, clear page that turns visitors into leads or customers. Fast, mobile-first, and built around your offer.',
  },
  {
    icon: '◈',
    title: 'Business Websites',
    desc: 'Multi-page sites for service businesses — portfolio, services, contact, and booking. Professional and maintainable.',
  },
  {
    icon: '◉',
    title: 'Web Applications',
    desc: 'Custom dashboards, booking systems, or client portals built with React and Node.js. Scalable as your business grows.',
  },
];

const PROCESS = [
  { num: '01', title: 'Discovery', desc: 'We talk about your business, your customers, and what success looks like for this project.' },
  { num: '02', title: 'Design & Plan', desc: 'I map out the structure and design before writing a single line of code. No surprises.' },
  { num: '03', title: 'Build', desc: 'Clean, well-organized code. You can see progress as I build — no black boxes.' },
  { num: '04', title: 'Deliver & Support', desc: 'Deployed, tested, and handed off with instructions. I remain available for questions.' },
];

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    role: 'Owner, SparkClean Co.',
    text: 'Nasir built our website in under 2 weeks. Inquiries through the contact form doubled in the first month. Clear communication throughout.',
    initial: 'S',
    color: '#e8f4f0',
    accent: '#2d7a5f',
  },
  {
    id: 2,
    name: 'James Okafor',
    role: 'Freelance Photographer',
    text: 'I needed a booking system that actually worked. Nasir delivered exactly what I described, on time and without any back and forth.',
    initial: 'J',
    color: '#f0f0f8',
    accent: '#4a4ab8',
  },
  {
    id: 3,
    name: 'Layla Hassan',
    role: 'Content Creator',
    text: 'My link-in-bio page loads instantly and looks better than anything I could find on Linktree. Exactly what I wanted.',
    initial: 'L',
    color: '#fdf0e8',
    accent: '#b85a20',
  },
];

const STACK = [
  { name: 'React', type: 'Frontend' },
  { name: 'Next.js', type: 'Frontend' },
  { name: 'Vite', type: 'Frontend' },
  { name: 'JavaScript', type: 'Language' },
  { name: 'Node.js', type: 'Backend' },
  { name: 'Express', type: 'Backend' },
  { name: 'MongoDB', type: 'Database' },
  { name: 'Nodemailer', type: 'Tooling' },
  { name: 'Git', type: 'Tooling' },
  { name: 'Vercel', type: 'Deploy' },
  { name: 'Render', type: 'Deploy' },
  { name: 'CSS / PostCSS', type: 'Styling' },
];

// ─── Component ────────────────────────────────────────────────
export default function Home() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '', sent: false, error: '' });
  const [menuOpen, setMenuOpen] = useState(false);
  const heroRef = useRef(null);

  // Simple reveal on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleForm = async(e) => {

    // e.preventDefault();
    // // Replace with your email service / API call
    // setFormState((p) => ({ ...p, sent: true }));
     e.preventDefault();
  try {
    const response = await fetch('https://formspree.io/f/xeelbqek', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: formState.name,
        email: formState.email,
        message: formState.message,
      }),
    });
    if (response.ok) {
      setFormState((p) => ({ ...p, sent: true }));
    } else {
      setFormState((p) => ({ ...p, error: 'Something went wrong. Try again.' }));
    }
  } catch (err) {
    setFormState((p) => ({ ...p, error: 'Something went wrong. Try again.' }));
  }
  };

  return (
    <div className="portfolio">

      {/* ── Nav ─────────────────────────────────── */}
      <header className="nav-bar">
        <a href="#hero" className="nav-logo">
          <span className="logo-mark">NS</span>
          <span className="logo-text">Nasir<span>.</span>dev</span>
        </a>
        <button
  className={`nav-hamburger ${menuOpen ? 'active' : ''}`}
  onClick={() => setMenuOpen(!menuOpen)}
  aria-label="Toggle menu"
  aria-expanded={menuOpen}
>
  <span /><span /><span />
</button>
        <nav className={`nav-links ${menuOpen ? 'open' : 'closed'}`}>
          {['Work', 'Services', 'Process', 'Stack', 'Testimonials','Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>
          ))}
          <a href="#contact" className="nav-cta" onClick={() => setMenuOpen(false)}>Let's Talk →</a>
        </nav>
      </header>

      {/* ── Hero ────────────────────────────────── */}
      <section id="hero" className="hero-section" ref={heroRef}>
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="container">
          <div className="hero-tag">Available for new projects</div>
          <h1 className="hero-headline">
            I build websites that<br />
            <span className="headline-stroke">help you get clients.</span>
          </h1>
          <p className="hero-sub">
            Custom React and Node.js websites for service businesses and creators.
            Clean code, clear communication, and delivered on time.
          </p>
          <div className="hero-actions">
            <a href="#work" className="btn btn-primary">See My Work</a>
            <a href="#contact" className="btn btn-ghost">Start a Project →</a>
          </div>
          <div className="hero-proof">
            <div className="proof-item"><span className="proof-num">8+</span><span>Projects built</span></div>
            <div className="proof-divider" />
            <div className="proof-item"><span className="proof-num">100%</span><span>On-time delivery</span></div>
            <div className="proof-divider" />
            <div className="proof-item"><span className="proof-num">MERN</span><span>Stack developer</span></div>
          </div>
        </div>
        <div className="hero-scroll-hint" aria-hidden="true">
          <span>scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* ── Value Prop ───────────────────────────── */}
      <section className="value-strip reveal">
        <div className="container">
          <p className="value-text">
            Most service businesses lose customers before they say a word — because their website is slow, unclear, or hard to use on mobile.
            <strong> I fix that.</strong>
          </p>
        </div>
      </section>

      {/* ── Work / Projects ──────────────────────── */}
      <section id="work" className="projects-section">
        <div className="container">
          <div className="section-label reveal">Selected Work</div>
          <h2 className="section-title reveal">Projects I've Built</h2>
          <p className="section-sub reveal">Each project was built to solve a real business problem, not just to look good.</p>

          <div className="projects-grid">
            {PROJECTS.map((p, i) => (
              <article
                key={p.id}
                className="project-card reveal"
                style={{ '--card-bg': p.color, '--card-accent': p.accent, animationDelay: `${i * 0.1}s` }}
              >
                <div className="project-card-inner">
                  <div className="project-top">
                    <span className="project-category">{p.category}</span>
                    <span className="project-label">On Request</span>
                  </div>
                  <h3 className="project-title">{p.title}</h3>
                  <p className="project-desc">{p.description}</p>
                  <div className="project-result">
                    <span className="result-dot" />
                    {p.result}
                  </div>
                  <div className="project-tags">
                    {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ─────────────────────────────── */}
      <section id="services" className="services-section">
        <div className="container">
          <div className="section-label reveal">What I Build</div>
          <h2 className="section-title reveal">Services</h2>
          <div className="services-grid">
            {SERVICES.map((s, i) => (
              <div key={s.title} className="service-card reveal" style={{ animationDelay: `${i * 0.12}s` }}>
                <div className="service-icon">{s.icon}</div>
                <h3 className="service-title">{s.title}</h3>
                <p className="service-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ──────────────────────────────── */}
      <section id="process" className="process-section">
        <div className="container">
          <div className="section-label reveal">How It Works</div>
          <h2 className="section-title reveal">My Process</h2>
          <p className="section-sub reveal">No guesswork. You know where things stand at every stage.</p>
          <div className="process-list">
            {PROCESS.map((step, i) => (
              <div key={step.num} className="process-item reveal" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="process-num">{step.num}</div>
                <div className="process-content">
                  <h3 className="process-title">{step.title}</h3>
                  <p className="process-desc">{step.desc}</p>
                </div>
                {i < PROCESS.length - 1 && <div className="process-connector" aria-hidden="true" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stack ────────────────────────────────── */}
      <section id="stack" className="stack-section">
        <div className="container">
          <div className="section-label reveal">Technologies</div>
          <h2 className="section-title reveal">Tech Stack</h2>
          <p className="section-sub reveal">Tools I use to build reliable, modern web applications.</p>
          <div className="stack-grid reveal">
            {STACK.map((tech) => (
              <div key={tech.name} className="stack-item">
                <span className="stack-name">{tech.name}</span>
                <span className="stack-type">{tech.type}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────── */}
      <section id="testimonials" className="testimonials-section">
        <div className="container">
          <div className="section-label reveal">Client Feedback</div>
          <h2 className="section-title reveal">What Clients Say</h2>
          <p className="section-sub reveal">
            Real feedback from people I have worked with directly.
          </p>
          <div className="testimonials-grid">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={t.id}
                className="testimonial-card reveal"
                style={{
                  '--t-bg': t.color,
                  '--t-accent': t.accent,
                  animationDelay: `${i * 0.12}s`
                }}
              >
                <div className="testimonial-quote" aria-hidden="true">"</div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-author">
                  <div
                    className="testimonial-avatar"
                    style={{ background: t.color, color: t.accent }}
                  >
                    {t.initial}
                  </div>
                  <div className="testimonial-info">
                    <strong className="testimonial-name">{t.name}</strong>
                    <span className="testimonial-role">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About ────────────────────────────────── */}
      <section id="about" className="about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-visual reveal">
              <div className="about-photo-placeholder">
                <img 
  src={profileImg} 
  alt="Nasir Siddique" 
  className="about-photo"
/>
              </div>
              <div className="about-card-float">
                <span className="about-card-icon">⚡</span>
                <div>
                  <strong>Fast turnaround</strong>
                  <p>Most projects in 1–2 weeks</p>
                </div>
              </div>
            </div>
            <div className="about-text">
              <div className="section-label reveal">About Me</div>
              <h2 className="section-title reveal">I write code that solves problems,<br />not just code that runs.</h2>
              <div className="about-body reveal">
                <p>
                  I'm a MERN stack developer focused on building websites that do something useful — 
                  get you inquiries, book you appointments, or tell your story clearly.
                </p>
                <p>
                  I work directly with business owners and creators. No account managers, no handoffs. 
                  You talk to the person building your site.
                </p>
                <p>
                  I'm currently taking on new projects. If you need a website that actually works for your business, let's talk.
                </p>
              </div>
              <a href="#contact" className="btn btn-primary reveal">Work With Me →</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact ──────────────────────────────── */}
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-left reveal">
              <div className="section-label">Contact</div>
              <h2 className="contact-title">Let's build something together.</h2>
              <p className="contact-sub">
                Tell me about your project. I'll respond within 24 hours with honest feedback and a rough plan.
              </p>
              <div className="contact-details">
                <a href="mailto:nasir@gmail.com" className="contact-link">
  nasirsiddique747@gmail.com
</a>
<a href="https://www.linkedin.com/in/nasirsiddique153/" className="contact-link" target="_blank" rel="noopener noreferrer">
  LinkedIn
</a>
<a href="https://x.com/NasirSi54962071" className="contact-link" target="_blank" rel="noopener noreferrer">
  Twitter
</a>
<a href="https://www.instagram.com/nasirsiddique153/" className="contact-link" target="_blank" rel="noopener noreferrer">
  Instagram
</a>
              </div>
            </div>
            <div className="contact-right reveal">
              {formState.sent ? (
                <div className="form-success">
                  <div className="success-icon">✓</div>
                  <h3>Message sent.</h3>
                  <p>I'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleForm} noValidate>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Your Name</label>
                      <input
                        id="name" type="text" placeholder="Jane Smith" required
                        value={formState.name}
                        onChange={(e) => setFormState((p) => ({ ...p, name: e.target.value }))}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email</label>
                      <input
                        id="email" type="email" placeholder="jane@business.com" required
                        value={formState.email}
                        onChange={(e) => setFormState((p) => ({ ...p, email: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Tell me about your project</label>
                    <textarea
                      id="message" rows={5} required
                      placeholder="What do you need built? What problem does it solve? Any timeline?"
                      value={formState.message}
                      onChange={(e) => setFormState((p) => ({ ...p, message: e.target.value }))}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary btn-block">Send Message →</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────── */}
      <footer className="footer">
        <div className="container">
          <div className="footer-inner">
            <span className="footer-brand">Nasir<span>.</span>dev</span>
            <p className="footer-copy">© 2024 Nasir Siddique. Built with React + Vite.</p>
            <a href="#hero" className="footer-top">Back to top ↑</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
