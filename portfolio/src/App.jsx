import { useEffect, useRef, useState } from "react";
import NeuralCanvas from "./NeuralCanvas.jsx";
import LossTicker from "./LossTicker.jsx";
import SkillIcon from "./SkillIcon.jsx";
import Art from "./Art.jsx";
import { profile, projects, kinds, features, certifications, education, resumeFile } from "./data.js";

const NAV = [
  ["about", "About"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["education", "Education"],
  ["certifications", "Certifications"],
  ["contact", "Contact"],
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const ids = NAV.map(([id]) => id);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(en.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return active;
}

function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");
  const flip = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch (e) {}
    setTheme(next);
  };
  return (
    <button className="icon-btn" onClick={flip} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
      {theme === "dark" ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
        </svg>
      )}
    </button>
  );
}

function Header({ active }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);
  return (
    <header className="header">
      <div className="wrap header-in">
        <a href="#top" className="brand" aria-label="Amalki Fernando, home">
          <span className="brand-mark">af</span>
          <span className="brand-name">Amalki Fernando</span>
        </a>
        <nav className={`nav ${open ? "open" : ""}`} aria-label="Primary">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? "on" : ""} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="btn btn-sm" href={resumeFile} target="_blank" rel="noreferrer">
            Resume
          </a>
          <ThemeToggle />
          <button
            className="icon-btn menu-btn"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero wrap" id="top">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="dot" /> BSc (Hons) IT · Artificial Intelligence · SLIIT
        </p>
        <h1 className="display">
          Amalki
          <br />
          <em>Fernando</em>
        </h1>
        <p className="lede">
          I build machine-learning models, and the full-stack apps that put them in front of real people.
        </p>
        <div className="cta">
          <a className="btn btn-solid" href="#projects">
            View my projects
          </a>
          <a className="btn" href="#contact">
            Get in touch
          </a>
        </div>
      </div>
      <div className="hero-viz">
        <div className="viz-card">
          <NeuralCanvas />
          <LossTicker />
        </div>
        <p className="viz-note">Hover the network to fire it. The loss curve is a simulation.</p>
      </div>
    </section>
  );
}

function SectionHead({ index, title, children }) {
  return (
    <div className="sec-head reveal">
      <span className="sec-index">{index}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

const DO = [
  {
    title: "Machine learning",
    text: "Classification, transfer learning, NLP and clustering, taken from a notebook to something people can try.",
    icon: "M4 18V9 M10 18V5 M16 18v-6 M22 18V8",
  },
  {
    title: "Full-stack web",
    text: "React front ends on ASP.NET Core, Node.js, Spring Boot or FastAPI back ends, with SQL and MongoDB behind them.",
    icon: "M8 8l-5 4 5 4 M16 8l5 4-5 4 M14 5l-4 14",
  },
  {
    title: "Mobile & cloud",
    text: "Flutter and React Native companions to my web apps, shipped with Docker, GitHub Actions and Azure.",
    icon: "M7 3h10a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z M11 18h2",
  },
];

const FACTS = [
  ["Studying", "BSc (Hons) in IT, specialising in Artificial Intelligence — SLIIT, 2024 – 2028"],
  ["Based in", profile.location],
  ["Interested in", "AI engineering and data science"],
  ["Open to", "Internships and projects where models meet real users"],
];

function About() {
  return (
    <section className="section wrap" id="about">
      <SectionHead index="01" title="About me" />
      <div className="about-grid">
        <div className="about-main reveal">
          <p className="about-lead">
            I'm Amalki, an AI undergraduate who likes finishing the whole loop, from the first dataset to an app someone
            can actually open.
          </p>
          <p>
            I'm in my third year at SLIIT, specialising in Artificial Intelligence. My focus is AI engineering and data
            science, and what I enjoy most is the part after the model works: putting an API around it, building an
            interface, and seeing someone use it.
          </p>
          <p>
            That's why my projects range from a ResNet50 sign-language classifier to a farming marketplace on ASP.NET
            Core and React. I work well in a team, I learn new tools quickly, and I'm looking for hands-on industry
            experience where I can keep growing.
          </p>
          <dl className="facts">
            {FACTS.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="about-side">
          {profile.photo && (
            <figure className="portrait reveal">
              <img src={profile.photo} alt="Portrait of Amalki Fernando" width="900" height="900" />
            </figure>
          )}
          <h3 className="side-title reveal">What I do</h3>
          {DO.map((d) => (
            <article className="do reveal" key={d.title}>
              <span className="do-ic" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d={d.icon} />
                </svg>
              </span>
              <div>
                <h4>{d.title}</h4>
                <p>{d.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function useInView() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([en]) => {
        if (en.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}

function ProjectCard({ p }) {
  const [ref, seen] = useInView();
  return (
    <li ref={ref} className={`card reveal ${seen ? "in" : ""}`}>
      <div className="card-img">
        {p.image ? <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" /> : <Art id={p.id} />}
      </div>
      <div className="card-body">
        <span className="card-kind">{kinds.find((k) => k.key === p.kind).label}</span>
        <h3>{p.title}</h3>
        <p className="card-detail">{p.detail}</p>
        <ul className="tags">
          {p.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <div className="card-links">
          {p.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="link">
              {l.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </li>
  );
}

function Projects() {
  const [kind, setKind] = useState("all");
  const list = projects.filter((p) => kind === "all" || p.kind === kind);
  return (
    <section className="section wrap" id="projects">
      <SectionHead index="02" title="Projects">
        Machine learning, web and mobile work from coursework, hackathons and personal builds.
      </SectionHead>
      <div className="filters reveal" role="tablist" aria-label="Filter projects">
        {kinds.map((k) => (
          <button
            key={k.key}
            role="tab"
            aria-selected={kind === k.key}
            className={kind === k.key ? "chip on" : "chip"}
            onClick={() => setKind(k.key)}
          >
            {k.label}
          </button>
        ))}
      </div>
      <ul className="cards">
        {list.map((p) => (
          <ProjectCard key={p.id} p={p} />
        ))}
      </ul>
    </section>
  );
}

function Skills() {
  const [hot, setHot] = useState(null);
  const hits = hot ? projects.filter((p) => p.stack.some((s) => s.toLowerCase() === hot.toLowerCase())) : [];
  return (
    <section className="section wrap" id="skills">
      <SectionHead index="03" title="Skills">
        The tools I work with. Tap one to see which projects use it.
      </SectionHead>
      <div className="feat-grid">
        {features.map((g) => (
          <div className="feat reveal" key={g.group}>
            <h3>{g.group}</h3>
            <ul className="tags big">
              {g.items.map((t) => {
                const used = projects.some((p) => p.stack.some((s) => s.toLowerCase() === t.toLowerCase()));
                return (
                  <li key={t}>
                    <button
                      className={`tag ${hot === t ? "hot" : ""} ${used ? "used" : ""}`}
                      onClick={() => setHot(hot === t ? null : t)}
                      aria-pressed={hot === t}
                    >
                      <SkillIcon name={t} />
                      {t}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <p className={`hot-out ${hot ? "show" : ""}`} aria-live="polite">
        {hot &&
          (hits.length
            ? `${hot} → ${hits.map((h) => h.title).join(", ")}`
            : `${hot} → still learning it, no project yet.`)}
      </p>
    </section>
  );
}

function Certifications() {
  return (
    <section className="section wrap" id="certifications">
      <SectionHead index="05" title="Certifications">
        Courses and programmes I've completed alongside my degree.
      </SectionHead>
      <ul className="certs">
        {certifications.map((c) => (
          <li className="cert reveal" key={c.title}>
            <span className="cert-ic" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="9" r="6" />
                <path d="M8.5 14.2 7 22l5-3 5 3-1.5-7.8" />
              </svg>
            </span>
            <div>
              <h3>{c.title}</h3>
              <p>{c.issuer}</p>
            </div>
          </li>
        ))}
      </ul>
      <a className="link cert-more" href={`${profile.linkedin}/details/certifications/`} target="_blank" rel="noreferrer">
        See all on LinkedIn <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}

function Education() {
  return (
    <section className="section wrap" id="education">
      <SectionHead index="04" title="Education">
        Where I've studied, and what I'm focused on now.
      </SectionHead>
      <ol className="timeline">
        {education.map((e) => (
          <li className="tl-item reveal" key={e.title + e.period}>
            <span className="tl-dot" aria-hidden="true" />
            <p className="tl-period">{e.period}</p>
            <h3>{e.title}</h3>
            <p className="tl-place">{e.place}</p>
            {e.text && <p className="tl-text">{e.text}</p>}
            {e.tags && (
              <ul className="tags">
                {e.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

const ICONS = {
  github:
    "M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3z",
  linkedin:
    "M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z",
};

// Fixed rails on wide screens: social links on the left, email on the right.
function SideBars() {
  return (
    <>
      <aside className="side side-left" aria-label="Social links">
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d={ICONS.github} />
          </svg>
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d={ICONS.linkedin} />
          </svg>
        </a>
        <a href={`mailto:${profile.email}`} aria-label="Email" title="Email">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="14" rx="2.5" />
            <path d="m4 7 8 6 8-6" />
          </svg>
        </a>
        <span className="side-line" aria-hidden="true" />
      </aside>
      <aside className="side side-right" aria-label="Email address">
        <a href={`mailto:${profile.email}`} className="side-mail">
          {profile.email}
        </a>
        <span className="side-line" aria-hidden="true" />
      </aside>
    </>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (e) {
      location.href = `mailto:${profile.email}`;
    }
  };
  return (
    <section className="section wrap" id="contact">
      <SectionHead index="06" title="Contact">
        Open to internships and projects. Send me a message and I’ll get back to you.
      </SectionHead>
      <div className="contact reveal">
        <div className="contact-body">
          <p>
            <span className="muted">$</span> predict <span className="acc">--task</span> "work together"
          </p>
          <p className="muted">→ confidence 0.98 · {profile.location}</p>
          <div className="contact-actions">
            <a className="btn btn-solid" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <button className="btn" onClick={copy}>
              {copied ? "Copied ✓" : "Copy email"}
            </button>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const active = useActiveSection();
  useReveal();
  return (
    <>
      <a className="skip" href="#about">
        Skip to content
      </a>
      <Header active={active} />
      <SideBars />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <footer className="footer wrap">
        <span>© {new Date().getFullYear()} Amalki Fernando</span>
        <span>Designed & built by Amalki · updated {new Date().toLocaleDateString("en-GB", { month: "short", year: "numeric" })}</span>
      </footer>
    </>
  );
}
