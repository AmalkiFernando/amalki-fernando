import {
  BrainCircuit,
  GraduationCap,
  Layers,
  Lightbulb,
  MapPin,
  Sparkles,
} from "lucide-react";
import Counter from "@/components/Counter";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { focusAreas, site, stats } from "@/data/site";

const PILLARS = [
  {
    icon: BrainCircuit,
    title: "Artificial Intelligence",
    description:
      "Machine learning, deep learning and NLP — from model training to evaluation.",
  },
  {
    icon: Layers,
    title: "Full-Stack Development",
    description:
      "React, Next.js and Node/Spring Boot backends connected by clean REST APIs.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description:
      "Breaking messy requirements into small, testable pieces I can actually ship.",
  },
  {
    icon: Sparkles,
    title: "Continuous Learning",
    description:
      "Always picking up the next tool — most recently CI/CD workflows with GitHub Actions.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="About Me"
          title="Turning curiosity into working software"
          lead="A short introduction to who I am, what I study and the kind of work I enjoy building."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Narrative */}
          <div>
            <Reveal>
              <p className="text-base leading-relaxed text-mist-300 sm:text-[1.05rem]">
                {site.summary}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-5 text-base leading-relaxed text-mist-400">
                {site.summarySecondary}
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="glass-card rounded-2xl p-4">
                  <dt className="flex items-center gap-2 text-xs uppercase tracking-wider text-mist-500">
                    <GraduationCap className="h-4 w-4 text-accent-400" aria-hidden="true" />
                    Studying
                  </dt>
                  <dd className="mt-2 text-sm font-medium text-mist-100">
                    BSc (Hons) in Artificial Intelligence, SLIIT
                  </dd>
                </div>
                <div className="glass-card rounded-2xl p-4">
                  <dt className="flex items-center gap-2 text-xs uppercase tracking-wider text-mist-500">
                    <MapPin className="h-4 w-4 text-azure-400" aria-hidden="true" />
                    Based in
                  </dt>
                  <dd className="mt-2 text-sm font-medium text-mist-100">
                    {site.location}
                  </dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8">
                <p className="mono-label">Focus areas</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {focusAreas.map((area) => (
                    <li
                      key={area}
                      className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-sm text-mist-300 transition-colors hover:border-accent-400/40 hover:text-mist-50"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Stats + pillars */}
          <div className="flex flex-col gap-6">
            <Reveal delay={0.1}>
              <ul className="grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <li
                    key={stat.label}
                    className="hover-ring glass-card rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1"
                  >
                    <p className="font-display text-3xl font-bold text-mist-50 sm:text-4xl">
                      <Counter value={stat.value} decimals={stat.decimals ?? 0} />
                      <span className="text-accent-400">{stat.suffix}</span>
                    </p>
                    <p className="mt-1.5 text-sm leading-snug text-mist-500">
                      {stat.label}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <ul className="grid gap-4 sm:grid-cols-2">
              {PILLARS.map((pillar, index) => (
                <Reveal key={pillar.title} delay={0.14 + index * 0.06} as="li">
                  <div className="hover-ring glass-card h-full rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-accent-400/25 bg-accent-400/10">
                      <pillar.icon
                        className="h-5 w-5 text-accent-300"
                        aria-hidden="true"
                      />
                    </span>
                    <h3 className="mt-4 text-base font-semibold">{pillar.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-mist-500">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
