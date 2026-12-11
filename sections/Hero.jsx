"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MousePointerClick,
} from "lucide-react";
import { site } from "@/data/site";

const FLOATING_TAGS = [
  { label: "TensorFlow", className: "left-0 top-10", delay: 0.9 },
  { label: "Next.js", className: "right-0 top-1/3", delay: 1.05 },
  { label: "Python", className: "bottom-14 left-2", delay: 1.2 },
];

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay) =>
    prefersReducedMotion
      ? { initial: false, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20 md:pt-32"
    >
      {/* Decorative backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-backdrop absolute inset-0 opacity-60" />
        <div className="animate-float absolute -left-24 top-10 h-[28rem] w-[28rem] rounded-full bg-accent-500/12 blur-[110px]" />
        <div className="animate-float absolute -right-20 bottom-0 h-[30rem] w-[30rem] rounded-full bg-azure-500/14 blur-[120px] [animation-delay:-4s]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink-950" />
      </div>

      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          {/* ---------------- Copy ---------------- */}
          <div className="max-w-2xl">
            <motion.div
              {...fadeUp(0)}
              className="inline-flex items-center gap-2.5 rounded-full border border-accent-400/25 bg-accent-400/8 px-4 py-1.5"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-accent-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-400" />
              </span>
              <span className="font-mono text-xs tracking-wider text-accent-300">
                Open to internships &amp; graduate roles
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.1)}
              className="mt-6 text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl"
            >
              Hi, I&apos;m{" "}
              <span className="gradient-text">Amalki Fernando</span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.18)}
              className="mt-5 font-display text-lg font-medium text-mist-200 sm:text-xl"
            >
              <span className="whitespace-nowrap">AI Undergraduate</span>
              <span className="mx-2.5 text-accent-400">|</span>
              <span className="whitespace-nowrap">Full-Stack Developer</span>
            </motion.p>

            <motion.p
              {...fadeUp(0.26)}
              className="mt-5 max-w-xl text-base leading-relaxed text-mist-400 sm:text-[1.05rem]"
            >
              {site.heroDescription}
            </motion.p>

            <motion.div
              {...fadeUp(0.34)}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent-400 to-azure-400 px-6 py-3.5 text-sm font-semibold text-ink-950 shadow-[0_14px_40px_-16px] shadow-accent-400/70 transition-transform duration-300 hover:-translate-y-0.5"
              >
                View My Projects
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-mist-100 transition-colors duration-300 hover:border-accent-400/50 hover:bg-accent-400/10 hover:text-mist-50"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact Me
              </a>

              <a
                href={site.cvPath}
                download
                className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold text-mist-400 underline-offset-4 transition-colors duration-300 hover:text-accent-300 hover:underline"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV
              </a>
            </motion.div>

            <motion.div
              {...fadeUp(0.42)}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              <div className="flex items-center gap-2">
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Amalki Fernando on GitHub (opens in a new tab)"
                  className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-mist-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-400/50 hover:text-accent-300"
                >
                  <Github className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Amalki Fernando on LinkedIn (opens in a new tab)"
                  className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-mist-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-azure-400/50 hover:text-azure-300"
                >
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${site.email}`}
                  aria-label={`Email ${site.name}`}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-mist-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-400/50 hover:text-accent-300"
                >
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>

              <p className="flex items-center gap-2 text-sm text-mist-500">
                <MapPin className="h-4 w-4 text-accent-400" aria-hidden="true" />
                {site.location}
              </p>
            </motion.div>
          </div>

          {/* ---------------- Portrait / identity card ---------------- */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[19rem] sm:max-w-sm lg:max-w-[26rem]"
          >
            <div className="relative aspect-square w-full">
              {/* Rotating conic ring */}
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,var(--color-accent-400)_90deg,transparent_180deg,var(--color-azure-400)_270deg,transparent_360deg)] opacity-45 blur-lg motion-safe:animate-spin [animation-duration:16s]"
              />

              {/* Static inner ring keeps the shape readable while the glow rotates. */}
              <div
                aria-hidden="true"
                className="absolute inset-7 rounded-full border border-white/10"
              />

              <div className="absolute inset-9 overflow-hidden rounded-full border border-accent-400/20 bg-gradient-to-b from-ink-850 to-ink-900 shadow-[inset_0_1px_0_0] shadow-white/8 backdrop-blur">
                {site.profileImage ? (
                  <Image
                    src={site.profileImage}
                    alt={`Portrait of ${site.name}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 60vw, 340px"
                    className="object-cover"
                  />
                ) : (
                  /* Photo placeholder — see README to swap in a real portrait. */
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-center">
                    <span className="gradient-text font-display text-6xl font-bold sm:text-7xl">
                      AF
                    </span>
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.25em] text-mist-600">
                      Amalki Fernando
                    </span>
                  </div>
                )}
              </div>

              {/* Floating technology chips */}
              {FLOATING_TAGS.map((tag) => (
                <motion.span
                  key={tag.label}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: tag.delay }}
                  className={`glass-card absolute ${tag.className} rounded-full px-3.5 py-1.5 font-mono text-xs text-mist-200 shadow-lg shadow-black/30`}
                >
                  {tag.label}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.a
          {...fadeUp(0.6)}
          href="#about"
          className="mx-auto mt-14 hidden w-fit items-center gap-2 text-xs uppercase tracking-[0.2em] text-mist-600 transition-colors hover:text-accent-300 md:flex"
        >
          <MousePointerClick className="h-4 w-4" aria-hidden="true" />
          Scroll to explore
        </motion.a>
      </div>
    </section>
  );
}
