import { Briefcase } from "lucide-react";
import { experience } from "@/data/experience";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-20 sm:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="Experience"
          title="My Professional Journey"
          script="So Far"
          description="From a WordPress internship to DevOps training — practical work, step by step."
        />

        <div className="relative mx-auto max-w-3xl">
          <div
            className="absolute bottom-2 left-[19px] top-2 w-px bg-gradient-to-b from-accent/60 via-line to-transparent sm:left-1/2"
            aria-hidden="true"
          />
          <ol className="space-y-8">
            {experience.map((item, index) => (
              <li key={item.role} className="relative pl-14 sm:w-1/2 sm:pl-0 sm:pr-12 sm:odd:ml-auto sm:odd:pl-12 sm:odd:pr-0 sm:even:text-right">
                <span
                  className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-card text-accent sm:left-auto sm:right-[-20px] sm:odd:left-[-20px] sm:odd:right-auto"
                  aria-hidden="true"
                >
                  <Briefcase className="h-[18px] w-[18px]" />
                </span>
                <Reveal delay={index * 0.1}>
                  <article className="card p-6 text-left">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-bold text-accent">
                        {item.period}
                      </span>
                      {item.current ? (
                        <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                          Current role
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-ink">{item.role}</h3>
                    <p className="mt-1 font-display text-sm font-bold text-accent">{item.company}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
