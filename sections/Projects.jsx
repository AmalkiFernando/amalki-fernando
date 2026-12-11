"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github, Lock, Star } from "lucide-react";
import ProjectModal from "@/components/ProjectModal";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { projectCategories, projects } from "@/data/projects";
import { site } from "@/data/site";

const MAX_VISIBLE_TECH = 4;

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const visibleProjects = useMemo(
    () =>
      activeFilter === "All"
        ? projects
        : projects.filter((project) => project.filter === activeFilter),
    [activeFilter],
  );

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          lead="Academic and personal projects spanning artificial intelligence, full-stack web development, backend engineering, IoT and networking."
        />

        {/* Category filters */}
        <Reveal delay={0.1}>
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-12 flex flex-wrap justify-center gap-2"
          >
            {projectCategories.map((category) => {
              const isActive = activeFilter === category;
              const count =
                category === "All"
                  ? projects.length
                  : projects.filter((project) => project.filter === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(category)}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-ink-950"
                      : "border border-white/10 bg-white/5 text-mist-400 hover:border-accent-400/35 hover:text-mist-100"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-accent-400 to-azure-400"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                    />
                  ) : null}
                  {category}
                  <span
                    className={`ml-1.5 font-mono text-xs ${
                      isActive ? "text-ink-950/60" : "text-mist-600"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Project grid */}
        <motion.ul
          layout={!prefersReducedMotion}
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.li
                key={project.slug}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard
                  project={project}
                  onOpen={() => setSelectedProject(project)}
                />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <Reveal delay={0.1}>
          <p className="mt-10 text-center text-sm text-mist-500">
            Some repositories are still private while I tidy them up.{" "}
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-accent-300 underline-offset-4 hover:underline"
            >
              Browse my GitHub profile
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </p>
        </Reveal>
      </div>

      <AnimatePresence>
        {selectedProject ? (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        ) : null}
      </AnimatePresence>
    </section>
  );
}

function ProjectCard({ project, onOpen }) {
  const hiddenTechCount = project.tech.length - MAX_VISIBLE_TECH;

  return (
    <article className="hover-ring glass-card group relative flex h-full flex-col rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1.5">
      {/* Glow that fades in on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-accent-400/8 via-transparent to-azure-400/8 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative flex items-start justify-between gap-3">
        <span className="font-mono text-xs uppercase tracking-wider text-accent-400">
          {project.filter}
        </span>
        <div className="flex items-center gap-2">
          {project.featured ? (
            <Star
              className="h-3.5 w-3.5 fill-azure-400/30 text-azure-400"
              aria-label="Featured project"
            />
          ) : null}
          <span className="font-mono text-xs text-mist-600">{project.year}</span>
        </div>
      </div>

      <h3 className="relative mt-3 text-lg font-semibold leading-snug transition-colors duration-300 group-hover:text-accent-200">
        {project.title}
      </h3>

      <p className="relative mt-2.5 text-sm leading-relaxed text-mist-500">
        {project.summary}
      </p>

      <ul className="relative mt-5 flex flex-wrap gap-1.5">
        {project.tech.slice(0, MAX_VISIBLE_TECH).map((tech) => (
          <li
            key={tech}
            className="rounded-md border border-white/8 bg-ink-850/70 px-2 py-1 text-[0.7rem] font-medium text-mist-400"
          >
            {tech}
          </li>
        ))}
        {hiddenTechCount > 0 ? (
          <li className="rounded-md border border-white/8 bg-ink-850/70 px-2 py-1 text-[0.7rem] font-medium text-mist-600">
            +{hiddenTechCount} more
          </li>
        ) : null}
      </ul>

      <div className="relative mt-auto flex items-center gap-3 pt-6">
        <button
          type="button"
          onClick={onOpen}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs font-semibold text-mist-100 transition-colors duration-200 hover:border-accent-400/50 hover:bg-accent-400/10 hover:text-accent-200"
        >
          View details
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        {project.repo ? (
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View the source code for ${project.title} on GitHub (opens in a new tab)`}
            className="grid h-8 w-8 place-items-center rounded-full border border-white/12 bg-white/5 text-mist-300 transition-colors duration-200 hover:border-accent-400/50 hover:text-accent-200"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
        ) : (
          <span
            title="Repository not public yet"
            className="grid h-8 w-8 place-items-center rounded-full border border-white/6 bg-white/2 text-mist-600"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sr-only">Repository for {project.title} is not public yet</span>
          </span>
        )}
      </div>
    </article>
  );
}
