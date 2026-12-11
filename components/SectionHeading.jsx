import Reveal from "@/components/Reveal";

/**
 * Consistent section header: mono eyebrow, display title, optional lead paragraph.
 */
export default function SectionHeading({ eyebrow, title, lead, align = "center" }) {
  const isCentered = align === "center";

  return (
    <div
      className={`max-w-2xl ${isCentered ? "mx-auto text-center" : "text-left"}`}
    >
      <Reveal>
        <p
          className={`mono-label flex items-center gap-3 ${
            isCentered ? "justify-center" : "justify-start"
          }`}
        >
          {isCentered ? (
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-accent-400" />
          ) : null}
          {eyebrow}
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-accent-400" />
        </p>
      </Reveal>

      <Reveal delay={0.08}>
        <h2 className="mt-4 text-3xl font-semibold sm:text-4xl md:text-[2.6rem]">
          {title}
        </h2>
      </Reveal>

      {lead ? (
        <Reveal delay={0.14}>
          <p className="mt-4 text-base leading-relaxed text-mist-400">{lead}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
