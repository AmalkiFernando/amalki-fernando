import {
  Boxes,
  Code2,
  Database,
  LayoutTemplate,
  Server,
  Sparkle,
  Wrench,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { skillGroups, softSkills } from "@/data/skills";

/** Icon names used in data/skills.js resolved to Lucide components. */
const ICONS = { Code2, LayoutTemplate, Server, Database, Boxes, Wrench };

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      {/* Section tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-ink-900/60 to-transparent"
      />

      <div className="container-page">
        <SectionHeading
          eyebrow="Skills"
          title="Technologies I work with"
          lead="The languages, frameworks and tools I've used across my academic and personal projects."
        />

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = ICONS[group.icon] ?? Code2;

            return (
              <Reveal key={group.title} delay={index * 0.06} as="li">
                <article className="hover-ring glass-card group h-full rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-accent-400/15 to-azure-400/10 transition-colors duration-300 group-hover:border-accent-400/40">
                      <Icon className="h-5 w-5 text-accent-300" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold">{group.title}</h3>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="cursor-default rounded-lg border border-white/10 bg-ink-850/60 px-3 py-1.5 text-[0.82rem] font-medium text-mist-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-400/45 hover:bg-accent-400/10 hover:text-accent-200"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </ul>

        {/* Soft skills */}
        <Reveal delay={0.1}>
          <div className="mt-8 rounded-2xl border border-white/10 bg-ink-900/50 p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-azure-400/25 bg-azure-400/10">
                <Sparkle className="h-5 w-5 text-azure-300" aria-hidden="true" />
              </span>
              <h3 className="text-base font-semibold">Soft Skills</h3>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {softSkills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-mist-300 transition-colors duration-200 hover:border-azure-400/40 hover:text-mist-50"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
