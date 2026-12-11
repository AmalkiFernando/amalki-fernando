import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { navLinks, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-ink-900/60">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Identity */}
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl border border-accent-400/40 bg-ink-900 font-display text-sm font-bold text-accent-300">
                AF
              </span>
              <span className="font-display text-base font-semibold text-mist-50">
                {site.name}
              </span>
            </a>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist-500">
              {site.title} focused on artificial intelligence, machine learning and
              full-stack development.
            </p>

            <p className="mt-4 flex items-center gap-2 text-sm text-mist-500">
              <MapPin className="h-4 w-4 text-accent-400" aria-hidden="true" />
              {site.location}
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer">
            <h2 className="text-sm font-semibold text-mist-100">Explore</h2>
            <ul className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-mist-500 transition-colors hover:text-accent-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="text-sm font-semibold text-mist-100">Get in touch</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 text-sm text-mist-500 transition-colors hover:text-accent-300"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Amalki Fernando on GitHub (opens in a new tab)"
                  className="inline-flex items-center gap-2 text-sm text-mist-500 transition-colors hover:text-accent-300"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Amalki Fernando on LinkedIn (opens in a new tab)"
                  className="inline-flex items-center gap-2 text-sm text-mist-500 transition-colors hover:text-azure-300"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-6 sm:flex-row">
          <p className="text-xs text-mist-600">
            © 2026 {site.name}. All rights reserved.
          </p>
          <p className="text-xs text-mist-600">
            Built with Next.js, Tailwind CSS &amp; Framer Motion.
          </p>
        </div>
      </div>
    </footer>
  );
}
