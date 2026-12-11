"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { navLinks, site } from "@/data/site";

const SECTION_IDS = navLinks.map((link) => link.href.slice(1));

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const prefersReducedMotion = useReducedMotion();

  // Solid glass background once the visitor leaves the top of the page.
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Highlight the nav item for whichever section owns the upper viewport.
  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll and allow Escape to dismiss the mobile menu.
  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-accent-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isScrolled || isMenuOpen
            ? "border-b border-white/10 bg-ink-950/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className="container-page flex h-16 items-center justify-between gap-4 md:h-[4.5rem]"
        >
          <a
            href="#home"
            onClick={closeMenu}
            className="group flex items-center gap-2.5 rounded-lg"
            aria-label={`${site.name} — back to top`}
          >
            <span className="relative grid h-9 w-9 place-items-center rounded-xl border border-accent-400/40 bg-ink-900 font-display text-sm font-bold text-accent-300 transition-colors group-hover:border-accent-400">
              AF
              <span className="pointer-events-none absolute inset-0 rounded-xl bg-accent-400/10 opacity-0 transition-opacity group-hover:opacity-100" />
            </span>
            <span className="hidden text-sm font-semibold tracking-tight text-mist-50 sm:block">
              Amalki<span className="text-accent-400">.</span>
            </span>
          </a>

          {/* Desktop navigation */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "text-mist-50"
                        : "text-mist-400 hover:text-mist-50"
                    }`}
                  >
                    {link.label}
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 -z-10 rounded-lg border border-accent-400/25 bg-accent-400/10"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32 }
                        }
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="group hidden items-center gap-2 rounded-full bg-gradient-to-r from-accent-400 to-azure-400 px-5 py-2.5 text-sm font-semibold text-ink-950 shadow-[0_8px_28px_-10px] shadow-accent-400/60 transition-transform duration-300 hover:-translate-y-0.5 sm:inline-flex"
            >
              Let&apos;s Connect
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-mist-200 transition-colors hover:border-accent-400/40 hover:text-mist-50 lg:hidden"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile navigation panel */}
        <AnimatePresence>
          {isMenuOpen ? (
            <motion.div
              id="mobile-menu"
              key="mobile-menu"
              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-white/10 bg-ink-950/95 backdrop-blur-xl lg:hidden"
            >
              <ul className="container-page flex flex-col gap-1 py-4">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href.slice(1);
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={closeMenu}
                        aria-current={isActive ? "true" : undefined}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                          isActive
                            ? "border border-accent-400/25 bg-accent-400/10 text-mist-50"
                            : "text-mist-400 hover:bg-white/5 hover:text-mist-50"
                        }`}
                      >
                        {link.label}
                        <ArrowRight className="h-4 w-4 opacity-40" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
                <li className="mt-2">
                  <a
                    href="#contact"
                    onClick={closeMenu}
                    className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-400 to-azure-400 px-4 py-3 text-base font-semibold text-ink-950"
                  >
                    Let&apos;s Connect
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  );
}
