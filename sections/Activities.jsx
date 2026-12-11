import { Compass, HeartHandshake, Stethoscope, Telescope, Users } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { activities } from "@/data/activities";

const ICONS = { Users, HeartHandshake, Stethoscope, Compass, Telescope };

export default function Activities() {
  return (
    <section id="activities" className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Activities"
          title="Beyond the coursework"
          lead="Clubs and associations I'm part of, where I've built teamwork, communication and community-service experience."
        />

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {activities.map((activity, index) => {
            const Icon = ICONS[activity.icon] ?? Users;

            return (
              <Reveal key={activity.name} delay={index * 0.06} as="li">
                <article className="hover-ring glass-card h-full rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-azure-400/15 to-accent-400/10">
                      <Icon className="h-5 w-5 text-azure-300" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[0.68rem] font-medium uppercase tracking-wider text-mist-500">
                      {activity.role}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-semibold leading-snug">
                    {activity.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist-500">
                    {activity.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
