# Amalki Fernando — Personal Portfolio

A modern, responsive developer portfolio built with **Next.js (App Router)**, **Tailwind CSS v4**, **Framer Motion** and **Lucide React**. It presents my background as an Artificial Intelligence undergraduate, my skills, projects, education, certifications and a working contact form that delivers real email.

**Live site:** _add your Vercel URL here after deploying_

---

## Table of contents

1. [Overview](#overview)
2. [Features](#features)
3. [Tech stack](#tech-stack)
4. [Folder structure](#folder-structure)
5. [Installation](#installation)
6. [Running locally](#running-locally)
7. [Environment variables](#environment-variables)
8. [Contact form setup (email delivery)](#contact-form-setup-email-delivery)
9. [Adding your CV and profile photo](#adding-your-cv-and-profile-photo)
10. [Build](#build)
11. [Deploying to Vercel](#deploying-to-vercel)
12. [Customization guide](#customization-guide)
13. [Accessibility & performance notes](#accessibility--performance-notes)

---

## Overview

A single-page portfolio with smooth anchor navigation between eleven sections:

Navbar → Hero → About → Skills → Projects → Education → Certifications → Journey → Activities → Contact → Footer

All content lives in plain JavaScript data files under `data/`, so updating the portfolio never requires touching UI components.

---

## Features

- **Sticky navbar** with scroll-aware background, active-section highlighting and an animated indicator pill
- **Responsive mobile menu** with body-scroll locking and `Escape`-to-close
- **Scroll progress bar** and **back-to-top** button
- **Animated hero** with call-to-action buttons that scroll to Projects and Contact, plus a working CV download
- **Animated statistics** that count up when scrolled into view
- **Project filtering** by category (All / AI-ML / Full Stack / Backend / IoT / Networking) with animated layout transitions
- **Project detail modal** with focus trapping, `Escape` to close and focus restoration
- **Timeline sections** for education and learning journey
- **Working contact form** — client + server validation, loading/success/error states, honeypot and timing spam traps, per-IP rate limiting, and real email delivery via Resend
- **SEO**: metadata, Open Graph, Twitter card, a generated OG image, JSON-LD `Person` schema, `sitemap.xml`, `robots.txt` and an SVG favicon
- **Accessibility**: semantic HTML, skip link, labelled form fields with `aria-invalid` / `aria-describedby`, visible focus rings, and full `prefers-reduced-motion` support
- **No horizontal scrolling** at any breakpoint from 320px upwards

---

## Tech stack

| Purpose    | Choice                             |
| ---------- | ---------------------------------- |
| Framework  | Next.js 15 (App Router)            |
| Language   | JavaScript (JSX)                   |
| Styling    | Tailwind CSS v4 (CSS-first config) |
| Animation  | Framer Motion                      |
| Icons      | Lucide React                       |
| Email      | Resend HTTP API (no SDK dependency)|
| Deployment | Vercel                             |

---

## Folder structure

```
amalki-fernando/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.js        # POST endpoint that validates + sends the email
│   ├── globals.css             # Design tokens, base styles, custom utilities
│   ├── icon.svg                # Favicon
│   ├── layout.js               # Fonts, metadata, JSON-LD schema
│   ├── opengraph-image.js      # Generated social share card
│   ├── page.js                 # Composes every section
│   ├── robots.js
│   └── sitemap.js
├── components/                 # Reusable UI building blocks
│   ├── BackToTop.jsx
│   ├── Counter.jsx             # Count-up animation for stats
│   ├── Footer.jsx
│   ├── Navbar.jsx
│   ├── ProjectModal.jsx        # Accessible project detail dialog
│   ├── Reveal.jsx              # Scroll-reveal wrapper
│   ├── ScrollProgress.jsx
│   ├── SectionHeading.jsx
│   └── Timeline.jsx
├── sections/                   # One file per page section
│   ├── About.jsx
│   ├── Activities.jsx
│   ├── Certifications.jsx
│   ├── Contact.jsx
│   ├── Education.jsx
│   ├── Hero.jsx
│   ├── Journey.jsx
│   ├── Projects.jsx
│   └── Skills.jsx
├── data/                       # ← EDIT THESE TO UPDATE THE PORTFOLIO
│   ├── activities.js
│   ├── certifications.js
│   ├── education.js
│   ├── journey.js
│   ├── projects.js
│   ├── site.js                 # Name, contact details, links, nav, stats
│   └── skills.js
├── lib/
│   └── validation.js           # Shared client + server form validation
├── public/
│   └── cv/                     # ← PUT YOUR CV PDF HERE
├── .env.example
├── jsconfig.json
├── next.config.mjs
├── postcss.config.mjs
└── package.json
```

---

## Installation

Requires **Node.js 18.18 or newer** (Node 20+ recommended).

```bash
git clone https://github.com/AmalkiFernando/<your-repo-name>.git
cd <your-repo-name>
npm install
```

---

## Running locally

```bash
npm run dev
```

Open <http://localhost:3000>.

The site renders fully without any environment variables — only the contact form's email delivery needs configuration.

---

## Environment variables

Copy the example file and fill in your values:

```bash
cp .env.example .env.local
```

| Variable              | Required        | Description                                                                                 |
| --------------------- | --------------- | ------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`      | for the form    | Your Resend API key. **Server-side only — never prefix with `NEXT_PUBLIC_`.**                 |
| `CONTACT_EMAIL`       | for the form    | Inbox that receives submissions — `03crishani@gmail.com`.                                     |
| `CONTACT_FROM_EMAIL`  | optional        | The `From` address. Defaults to `Portfolio Contact <onboarding@resend.dev>`.                   |
| `NEXT_PUBLIC_SITE_URL`| recommended     | Canonical URL used for Open Graph tags and the sitemap, e.g. `https://amalki-fernando.vercel.app`. |

`.env.local` is already in `.gitignore` — never commit it.

---

## Contact form setup (email delivery)

The form posts to `/api/contact`, a Next.js Route Handler that runs **on the server**. Your API key is read from `process.env` inside that handler and is never sent to the browser.

### Steps

1. Create a free account at <https://resend.com> — **sign up with `03crishani@gmail.com`**. On the free tier without a verified domain, Resend only delivers to the address that owns the account, so signing up with this address is what makes delivery work immediately.
2. Go to **API Keys → Create API Key**, give it *Sending access*, and copy the key (it starts with `re_`).
3. Add it to `.env.local`:

   ```bash
   RESEND_API_KEY=re_your_key_here
   CONTACT_EMAIL=03crishani@gmail.com
   CONTACT_FROM_EMAIL=Portfolio Contact <onboarding@resend.dev>
   ```

4. Restart `npm run dev` and submit the form. The message arrives at `03crishani@gmail.com`.

### What the email contains

```
Name:    [submitted name]
Email:   [submitted email]
Subject: [submitted subject]
Message: [submitted message]
```

The **Reply-To** header is set to the visitor's email address, so replying from Gmail goes straight back to them.

### Optional: send from your own domain

If you buy a domain, add it under **Resend → Domains**, complete the DNS records, then change:

```bash
CONTACT_FROM_EMAIL=Portfolio <contact@yourdomain.com>
```

That also removes the "only send to your own address" restriction.

### Validation and spam protection

- Both the browser and the server run the same rules from `lib/validation.js` — name 2–80 chars, valid email, subject 3–120 chars, message 20–3000 chars
- Hidden honeypot field that only bots fill in
- Submissions faster than 2.5 seconds are silently discarded
- Per-IP rate limit of 3 messages per 10 minutes
- Submitted text is HTML-escaped before it enters the email body, and CR/LF is stripped from the subject to prevent header injection
- Nothing is stored anywhere — the message is delivered and discarded

### Prefer EmailJS instead?

Not necessary here — EmailJS exists for static sites with no backend, and this project has one. The server route is more secure because the API key never reaches the browser. Stick with Resend.

---

## Adding your CV and profile photo

**CV (required for the Download CV button):**

Save your PDF as:

```
public/cv/Amalki-Fernando-CV.pdf
```

That exact filename is what the button links to. To use a different name, update `cvPath` in `data/site.js`.

**Profile photo (optional):**

1. Save your photo as `public/profile.jpg` (a square image works best, at least 600×600)
2. In `data/site.js`, change:

   ```js
   profileImage: null,
   ```

   to:

   ```js
   profileImage: "/profile.jpg",
   ```

The hero swaps the "AF" monogram for your photo automatically. Until then, the monogram placeholder is shown.

---

## Build

```bash
npm run build   # production build
npm start       # serve the production build locally
```

---

## Deploying to Vercel

### Connect your GitHub repository

1. Create a new repository on GitHub (e.g. `Personal-Portfolio`) under <https://github.com/AmalkiFernando>
2. Push this project:

   ```bash
   git add .
   git commit -m "Add portfolio website"
   git branch -M main
   git remote add origin https://github.com/AmalkiFernando/Personal-Portfolio.git
   git push -u origin main
   ```

### Deploy

1. Go to <https://vercel.com> and sign in **with GitHub**
2. Click **Add New → Project** and import the repository
3. Vercel auto-detects Next.js — leave the build settings as they are
4. Before clicking Deploy, open **Environment Variables** and add:

   | Name                   | Value                                       |
   | ---------------------- | ------------------------------------------- |
   | `RESEND_API_KEY`       | your `re_…` key                             |
   | `CONTACT_EMAIL`        | `03crishani@gmail.com`                      |
   | `CONTACT_FROM_EMAIL`   | `Portfolio Contact <onboarding@resend.dev>` |
   | `NEXT_PUBLIC_SITE_URL` | your final Vercel URL                       |

5. Click **Deploy**

Every push to `main` redeploys automatically. After the first deploy, copy the live URL into `NEXT_PUBLIC_SITE_URL` and redeploy so Open Graph tags and the sitemap point at the right domain.

---

## Customization guide

Everything you'll normally want to change lives in `data/`:

| To change                             | Edit                                                          |
| ------------------------------------- | ------------------------------------------------------------- |
| Name, title, email, phone, links, CV path | `data/site.js`                                             |
| Hero description and About paragraphs | `data/site.js` (`heroDescription`, `summary`, `summarySecondary`) |
| Highlight statistics                  | `data/site.js` (`stats`)                                      |
| Navbar links                          | `data/site.js` (`navLinks`) — `href` must match a section `id` |
| Projects, categories, repo/demo links | `data/projects.js`                                            |
| Skills and soft skills                | `data/skills.js`                                              |
| Education timeline                    | `data/education.js`                                           |
| Certifications                        | `data/certifications.js`                                      |
| Learning journey timeline             | `data/journey.js`                                             |
| Clubs and associations                | `data/activities.js`                                          |
| Colours, fonts, spacing tokens        | `app/globals.css` (the `@theme` block)                        |
| Page title / meta description         | `data/site.js` (`seo`)                                        |

### Adding a project

Append an object to the array in `data/projects.js`:

```js
{
  slug: "unique-slug",
  title: "Project name",
  category: "Full-Stack Web Application", // shown in the modal
  filter: "Full Stack",                   // must match projectCategories
  year: "2026",
  featured: true,                          // optional star badge
  summary: "One line for the card.",
  description: "Full paragraph for the modal.",
  highlights: ["Bullet one", "Bullet two"],
  tech: ["Next.js", "MySQL"],
  repo: "https://github.com/AmalkiFernando/repo-name", // or null
  demo: null,                                           // or a live URL
}
```

`repo: null` renders a disabled "Repository not public yet" state instead of a broken link. Add the real URL later and the button activates on its own. The same applies to `url` on certifications.

### Changing the colour scheme

Edit the CSS custom properties in the `@theme` block of `app/globals.css`. The accent colours (`--color-accent-*` mint, `--color-azure-*` blue) drive every gradient, badge and glow on the site.

---

## Accessibility & performance notes

- Every animation is disabled when the visitor's system requests reduced motion
- The project modal traps focus, closes on `Escape` and returns focus to the button that opened it
- Form errors are announced with `aria-invalid` / `aria-describedby`, and submission status uses an `aria-live` region
- All external links use `target="_blank"` with `rel="noopener noreferrer"` and descriptive accessible labels
- Fonts are self-hosted and preloaded automatically by `next/font` — no render-blocking Google Fonts request
- No images to optimise by default; adding `profile.jpg` routes it through `next/image`
- Verified free of horizontal overflow from 320px to 1920px

---

© 2026 Amalki Fernando. All rights reserved.
