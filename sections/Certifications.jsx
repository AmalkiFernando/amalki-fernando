import { BadgeCheck, ExternalLink } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { certifications } from "@/data/certifications";

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Certifications"
          title="Courses & credentials"
          lead="Structured training I've completed alongside my degree to deepen my AI, data science and programming foundations."
        />

        <ul className="mt-16 grid gap-5 sm:grid-cols-2">
          {certifications.map((certification, index) => (
            <Reveal key={certification.title} delay={index * 0.07} as="li">
              <article className="hover-ring glass-card flex h-full gap-4 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-accent-400/25 bg-gradient-to-br from-accent-400/15 to-azure-400/10">
                  <BadgeCheck className="h-5 w-5 text-accent-300" aria-hidden="true" />
                </span>

                <div className="min-w-0">
                  <p className="font-mono text-[0.68rem] uppercase tracking-wider text-azure-400">
                    {certification.track}
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold leading-snug">
                    {certification.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist-500">
                    {certification.issuer}
                  </p>

                  {/* Rendered only when a real credential URL exists in the data file. */}
                  {certification.url ? (
                    <a
                      href={certification.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent-300 underline-offset-4 hover:underline"
                    >
                      View credential
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
