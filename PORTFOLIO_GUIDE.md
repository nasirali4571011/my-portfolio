# MERN Stack Developer Portfolio — Complete Build Guide

---

## PART 1 — Portfolio Structure

The portfolio is a single-page application (SPA) with 7 clearly defined sections. Each section has one job.

```
SECTION          JOB
────────────────────────────────────────────────────
Nav              Sticky. Logo + links + "Let's Talk" CTA
Hero             Headline, subtext, two CTAs, proof numbers
Value Strip      One-sentence problem statement
Work             3 project cards with results, not just descriptions
Services         3 service types with plain English descriptions
Process          4-step process that removes buying anxiety
Stack            Grid of technologies (categorized)
About            Brief, honest, first-person bio
Contact          Message form + direct email + social links
Footer           Copyright + back to top
```

**Design Principles:**
- No hero animations with buzzwords
- Every section answers a question the client actually has
- Proof before pitch (projects before services)
- One CTA per section maximum

---

## PART 2 — Homepage Copy

### Nav
```
[NS logo]  nasir.dev         Work  Services  Process  Stack  Contact  [Let's Talk →]
```

### Hero
**Tag:** `● Available for new projects`

**Headline:**
> I build websites that
> **help you get clients.**

**Subtext:**
> Custom React and Node.js websites for service businesses and creators.
> Clean code, clear communication, and delivered on time.

**CTAs:** `See My Work` · `Start a Project →`

**Proof bar:** `3+ Projects built` · `100% On-time delivery` · `MERN Stack developer`

---

### Value Strip
> Most service businesses lose customers before they say a word — because their website is slow, unclear, or hard to use on mobile. **I fix that.**

---

### Work Section
**Label:** `Selected Work`
**Title:** `Projects I've Built`
**Sub:** `Each project was built to solve a real business problem, not just to look good.`

**Project 1 — Service Business Landing Page**
Category: Local Business
Description: A conversion-focused website for a home cleaning service. Mobile-first design, contact form with email integration, and Google Maps embed.
Result: ✓ Structured for lead capture and local SEO
Tags: React · Node.js · Nodemailer

**Project 2 — Creator Link-in-Bio Page**
Category: Creator Economy
Description: A clean, fast personal hub for a content creator — links, social proof, and one clear CTA. Built to load in under 1 second.
Result: ✓ Sub-1s load time, fully responsive
Tags: React · Vite · CSS

**Project 3 — Booking System for Freelancer**
Category: Service Business
Description: A simple appointment booking flow for a photography studio — calendar integration, confirmation emails, and an admin view.
Result: ✓ Replaced manual DMs with structured bookings
Tags: React · Express · MongoDB

---

### Services Section
**Label:** `What I Build`
**Title:** `Services`

**Landing Pages**
A single, clear page that turns visitors into leads or customers. Fast, mobile-first, and built around your offer.

**Business Websites**
Multi-page sites for service businesses — portfolio, services, contact, and booking. Professional and maintainable.

**Web Applications**
Custom dashboards, booking systems, or client portals built with React and Node.js. Scalable as your business grows.

---

### Process Section
**Label:** `How It Works`
**Title:** `My Process`
**Sub:** `No guesswork. You know where things stand at every stage.`

**01 — Discovery**
We talk about your business, your customers, and what success looks like for this project.

**02 — Design & Plan**
I map out the structure and design before writing a single line of code. No surprises.

**03 — Build**
Clean, well-organized code. You can see progress as I build — no black boxes.

**04 — Deliver & Support**
Deployed, tested, and handed off with instructions. I remain available for questions.

---

### About Section
**Title:** `I write code that solves problems, not just code that runs.`

> I'm a MERN stack developer focused on building websites that do something useful — get you inquiries, book you appointments, or tell your story clearly.
>
> I work directly with business owners and creators. No account managers, no handoffs. You talk to the person building your site.
>
> I'm currently taking on new projects. If you need a website that actually works for your business, let's talk.

---

### Contact Section
**Title:** `Let's build something together.`

**Sub:**
> Tell me about your project. I'll respond within 24 hours with honest feedback and a rough plan.

**Form fields:** Name · Email · Project description (textarea)
**Links:** Email · LinkedIn · GitHub

---

## PART 3 — Tech Stack Layout

Displayed as a grid with name + category badge:

```
React          → Frontend
Next.js        → Frontend
Vite           → Frontend
JavaScript     → Language
Node.js        → Backend
Express        → Backend
MongoDB        → Database
Nodemailer     → Tooling
Git            → Tooling
Vercel         → Deploy
Render         → Deploy
CSS / PostCSS  → Styling
```

**Presentation rule:** Show tech you've actually used. Don't list TypeScript, Docker, AWS unless you've shipped with them.

---

## PART 4 — React Folder Structure

```
portfolio/
├── public/
│   ├── favicon.ico
│   └── og-image.png              # Open Graph image for social sharing
│
├── src/
│   ├── assets/
│   │   └── profile.jpg           # Your photo (replace placeholder)
│   │
│   ├── components/               # Reusable UI pieces
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   │
│   ├── sections/                 # Each homepage section (if extracted)
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   ├── Services.jsx
│   │   ├── Process.jsx
│   │   ├── Stack.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx              # Composes all sections
│   │   └── Home.css              # All styles (or per-section CSS)
│   │
│   ├── data/
│   │   └── content.js            # All copy, projects, stack data — edit here
│   │
│   ├── hooks/
│   │   └── useScrollReveal.js    # Intersection Observer hook
│   │
│   ├── styles/
│   │   └── globals.css           # Tokens, reset, typography
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── vite.config.js
├── postcss.config.js
├── package.json
└── .env.example
```

**Key principle:** All content (copy, projects, stack) lives in `data/content.js`. When you update a project or tech, you change one file.

---

## PART 5 — Home.jsx Code

See `src/pages/Home.jsx` in the project files.

**Architecture notes:**
- All data arrays (`PROJECTS`, `SERVICES`, `STACK`, `PROCESS`) are defined at the top of the file. Move these to `data/content.js` when the site grows.
- `useScrollReveal` uses `IntersectionObserver` — no library needed.
- Contact form `handleForm` is a stub. Wire it to Formspree, EmailJS, or your own API endpoint.
- The `headline-stroke` CSS class uses `-webkit-text-stroke` for the outlined text effect in the hero.

---

## PART 6 — Deployment Plan

### Step 1 — Prep

```bash
# In your project root
npm run build
# Output goes to dist/
```

Check that `dist/` looks correct locally:
```bash
npm run preview
```

---

### Step 2 — Deploy Frontend → Vercel (Free)

1. Push your project to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Project
3. Select your GitHub repo
4. Framework: **Vite** (auto-detected)
5. Build command: `npm run build`
6. Output directory: `dist`
7. Click Deploy

**Custom domain (optional):**
- Buy a domain (Namecheap, ~$10/yr)
- Add it in Vercel → Settings → Domains
- Update DNS records as Vercel instructs

---

### Step 3 — Contact Form Options

**Option A: Formspree (simplest, no backend)**
```jsx
// Replace handleForm with:
const handleForm = async (e) => {
  e.preventDefault();
  await fetch('https://formspree.io/f/YOUR_ID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formState),
  });
  setFormState(p => ({ ...p, sent: true }));
};
```

**Option B: EmailJS (client-side email)**
```bash
npm install @emailjs/browser
```
Configure at emailjs.com and call `emailjs.send()` in `handleForm`.

**Option C: Your own Express API (already know how)**
Point `fetch` at your Render-hosted API endpoint.

---

### Step 4 — SEO Basics

Install react-helmet-async:
```bash
npm install react-helmet-async
```

Add to `main.jsx`:
```jsx
import { HelmetProvider } from 'react-helmet-async';
// Wrap <App /> with <HelmetProvider>
```

Add to `Home.jsx`:
```jsx
import { Helmet } from 'react-helmet-async';

<Helmet>
  <title>Nasir Siddique — MERN Stack Developer</title>
  <meta name="description" content="Custom React and Node.js websites for service businesses and creators. Fast, clean, and built to convert." />
  <meta property="og:title" content="Nasir Siddique — MERN Stack Developer" />
  <meta property="og:description" content="Custom websites for service businesses and creators." />
  <meta property="og:image" content="https://yoursite.com/og-image.png" />
</Helmet>
```

---

### Step 5 — Outreach Checklist

Before sending a single cold message, confirm:

- [ ] Portfolio URL works on mobile (test on your actual phone)
- [ ] All project links either open live demos or say "case study available on request"
- [ ] Contact form sends to your email correctly
- [ ] Your email address and at least one social link work
- [ ] Page loads in under 3 seconds (test at pagespeed.web.dev)
- [ ] Grammar and spelling checked (Grammarly, free tier)
- [ ] Hero section is visible above the fold on mobile

---

### Cold Outreach Template (attach your portfolio URL)

```
Subject: Website for [Their Business Name]

Hi [Name],

I came across [Their Business] and noticed your website could be improved 
to capture more leads — specifically [one specific thing: mobile layout, 
no contact form, slow load time].

I'm a web developer who builds custom sites for service businesses. 
I've attached my portfolio: [yoursite.com]

If you'd like a free 15-minute call to talk through what a better site 
could do for your business, I'm available this week.

— Nasir
```

**Target list to start:**
- Local service businesses with outdated sites (cleaning, landscaping, photography, coaching)
- Freelancers or creators with no website or a basic Linktree
- Businesses you find on Google Maps with bad or missing websites

---

## Quick Reference

| What | Where |
|------|-------|
| Change hero text | `Home.jsx` → `hero-headline` JSX |
| Add a project | `PROJECTS` array at top of `Home.jsx` |
| Change colors | `Home.css` → `:root` variables |
| Change fonts | `Home.css` → Google Fonts import + `--serif`/`--sans` variables |
| Wire contact form | `handleForm` function in `Home.jsx` |
| Add your photo | Replace `.about-photo-placeholder` with `<img src={profileImg} />` |
