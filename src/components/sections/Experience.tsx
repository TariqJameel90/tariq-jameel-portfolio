import { ArrowRight, Briefcase } from "lucide-react";
import { experience } from "@/data/experience";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-14 sm:py-16">
      <div className="container-site">
        <SectionHeading
          eyebrow="Experience"
          title="My Professional Journey"
          script="So Far"
          description="From a WordPress internship to DevOps training — practical work, step by step."
        />

        <ol className="relative mx-5 max-w-3xl space-y-6 border-l border-line pl-10 sm:mx-auto sm:pl-14">
          {experience.map((item, index) => (
            <li key={item.role} className="relative">
              <span
                className="absolute -left-[61px] top-5 flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-card text-accent sm:-left-[77px]"
                aria-hidden="true"
              >
                <Briefcase className="h-[18px] w-[18px]" />
              </span>
              <Reveal delay={index * 0.1}>
                <article className="card p-6 transition hover:border-accent/50 sm:p-7">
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

        <Reveal className="mt-10 text-center">
          <a
            href="/experience"
            className="inline-flex items-center gap-1.5 font-semibold text-accent underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink"
          >
            See my experience in detail
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
