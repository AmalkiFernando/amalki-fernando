"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarDays, ExternalLink, Github, Lock, Tag, X } from "lucide-react";

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

/**
 * Accessible project detail dialog.
 * Traps focus, closes on Escape or backdrop click, and restores focus on close.
 */
export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(dialogRef.current.querySelectorAll(FOCUSABLE));
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center overflow-y-auto bg-ink-950/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 32, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-white/12 bg-ink-900 shadow-2xl shadow-black/60 sm:rounded-3xl"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 border-b border-white/10 bg-ink-900/95 px-6 py-5 backdrop-blur sm:px-8">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-400/25 bg-accent-400/10 px-2.5 py-1 font-mono text-accent-300">
                  <Tag className="h-3 w-3" aria-hidden="true" />
                  {project.category}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-mist-400">
                  <CalendarDays className="h-3 w-3" aria-hidden="true" />
                  {project.year}
                </span>
              </div>
              <h3
                id="project-modal-title"
                className="mt-3 text-xl font-semibold leading-snug sm:text-2xl"
              >
                {project.title}
              </h3>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-mist-300 transition-colors hover:border-accent-400/40 hover:text-mist-50"
            >
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-6 sm:px-8">
          <p className="text-sm leading-relaxed text-mist-300 sm:text-[0.95rem]">
            {project.description}
          </p>

          {project.highlights?.length ? (
            <div className="mt-6">
              <p className="mono-label">What it does</p>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3 text-sm text-mist-400">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-accent-400 to-azure-400"
                    />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="mt-6">
            <p className="mono-label">Tech stack</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  className="rounded-lg border border-white/10 bg-ink-850 px-2.5 py-1 text-xs font-medium text-mist-300"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">
            {project.repo ? (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-mist-100 transition-colors hover:border-accent-400/50 hover:text-mist-50"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                View source
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/2 px-5 py-2.5 text-sm font-medium text-mist-600">
                <Lock className="h-4 w-4" aria-hidden="true" />
                Repository not public yet
              </span>
            )}

            {project.demo ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-400 to-azure-400 px-5 py-2.5 text-sm font-semibold text-ink-950"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Live demo
              </a>
            ) : null}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
