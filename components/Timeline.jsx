import Reveal from "@/components/Reveal";

/**
 * Shared vertical timeline used by the Education and Journey sections.
 * A single gradient rail runs down the left with a marker per entry.
 */
export function Timeline({ children, className = "" }) {
  return (
    <ol className={`relative space-y-6 ps-8 sm:ps-10 ${className}`}>
      <span
        aria-hidden="true"
        className="absolute left-[7.5px] top-2 bottom-2 w-px bg-gradient-to-b from-accent-400/70 via-azure-400/40 to-transparent"
      />
      {children}
    </ol>
  );
}

export function TimelineItem({ children, delay = 0, isCurrent = false }) {
  return (
    <Reveal as="li" delay={delay} className="relative">
      <span
        aria-hidden="true"
        className={`absolute -start-8 top-6 grid h-4 w-4 place-items-center rounded-full border-2 sm:-start-10 ${
          isCurrent
            ? "border-accent-400 bg-ink-950"
            : "border-azure-400/50 bg-ink-950"
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            isCurrent ? "bg-accent-400" : "bg-azure-400/60"
          }`}
        />
        {isCurrent ? (
          <span className="animate-pulse-ring absolute inset-0 rounded-full border border-accent-400" />
        ) : null}
      </span>
      {children}
    </Reveal>
  );
}
