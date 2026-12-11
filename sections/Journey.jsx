import { Info } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { Timeline, TimelineItem } from "@/components/Timeline";
import { journey } from "@/data/journey";

export default function Journey() {
  const lastIndex = journey.length - 1;

  return (
    <section id="journey" className="relative py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-ink-900/60 to-transparent"
      />

      <div className="container-page">
        <SectionHeading
          eyebrow="My Journey"
          title="How I've been learning"
          lead="A year-by-year look at the studies and projects that have shaped my skills so far."
        />

        <div className="mx-auto mt-16 max-w-3xl">
          <Reveal>
            <p className="mb-8 flex items-start gap-2.5 rounded-xl border border-white/8 bg-white/3 px-4 py-3 text-sm text-mist-500">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-azure-400" aria-hidden="true" />
              This timeline tracks my academic and project milestones — I&apos;m
              currently seeking my first industry experience.
            </p>
          </Reveal>

          <Timeline>
            {journey.map((milestone, index) => (
              <TimelineItem
                key={`${milestone.year}-${milestone.title}`}
                delay={index * 0.07}
                isCurrent={index === lastIndex}
              >
                <article className="hover-ring glass-card rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-gradient-to-r from-accent-400/20 to-azure-400/20 px-3 py-1 font-mono text-xs font-semibold text-accent-300">
                      {milestone.year}
                    </span>
                    <span className="text-xs uppercase tracking-wider text-mist-600">
                      {milestone.org}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold leading-snug">
                    {milestone.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-mist-400">
                    {milestone.description}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {milestone.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-white/8 bg-ink-850/70 px-2 py-1 text-[0.7rem] font-medium text-mist-400"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              </TimelineItem>
            ))}
          </Timeline>
        </div>
      </div>
    </section>
  );
}
