import { Award, GraduationCap } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { Timeline, TimelineItem } from "@/components/Timeline";
import { education } from "@/data/education";

export default function Education() {
  return (
    <section id="education" className="relative py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-ink-900/60 to-transparent"
      />

      <div className="container-page">
        <SectionHeading
          eyebrow="Education"
          title="Academic background"
          lead="My formal education, from secondary school through to my ongoing degree in Artificial Intelligence."
        />

        <div className="mx-auto mt-16 max-w-3xl">
          <Timeline>
            {education.map((entry, index) => (
              <TimelineItem
                key={entry.degree}
                delay={index * 0.08}
                isCurrent={Boolean(entry.current)}
              >
                <article className="hover-ring glass-card rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs tracking-wider text-accent-400">
                      {entry.period}
                    </span>
                    {entry.current ? (
                      <span className="rounded-full border border-accent-400/30 bg-accent-400/10 px-2.5 py-0.5 text-[0.68rem] font-semibold uppercase tracking-wider text-accent-300">
                        In progress
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-3 flex items-start gap-2.5 text-lg font-semibold leading-snug">
                    <GraduationCap
                      className="mt-0.5 h-5 w-5 shrink-0 text-azure-400"
                      aria-hidden="true"
                    />
                    {entry.degree}
                  </h3>

                  <p className="mt-2 text-sm text-mist-400">{entry.institution}</p>

                  {entry.details.length > 0 ? (
                    <ul className="mt-4 space-y-1.5">
                      {entry.details.map((detail) => (
                        <li key={detail} className="flex gap-2.5 text-sm text-mist-500">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-mist-600"
                          />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {entry.badges.length > 0 ? (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {entry.badges.map((badge) => (
                        <li
                          key={badge}
                          className="inline-flex items-center gap-1.5 rounded-full border border-azure-400/25 bg-azure-400/10 px-3 py-1 text-xs font-medium text-azure-300"
                        >
                          <Award className="h-3.5 w-3.5" aria-hidden="true" />
                          {badge}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              </TimelineItem>
            ))}
          </Timeline>
        </div>
      </div>
    </section>
  );
}
