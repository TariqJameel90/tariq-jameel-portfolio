import type { Metadata } from "next";
import { ArrowRight, Check, FlaskConical, Search, Target } from "lucide-react";
import { currentFocus, howILearn, journeyStages, nextGoals } from "@/data/learning";
import { learningProjects } from "@/data/projects";
import { CtaStrip } from "@/components/ui/CtaStrip";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const description =
  "Tariq Jameel's learning journey — currently training in Local SEO, building Linux, Docker, Kubernetes, and networking skills in hands-on labs, one focus at a time with honest skill labels.";

export const metadata: Metadata = {
  alternates: { canonical: "/learning-journey" },
  title: "Learning Journey",
  description,
  openGraph: {
    type: "website",
    url: "/learning-journey",
    title: "Learning Journey — Tariq Jameel",
    description,
    siteName: "Tariq Jameel Portfolio",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Learning Journey — Tariq Jameel",
    description,
  },
};

export default function LearningJourneyPage() {
  return (
    <>
      <PageHero eyebrow="Learning Journey" title="One Focus at a" script="Time">
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted">
          I am building my career in the open: focused learning every day, hands-on labs, and
          honest labels on every skill. This page shows where I have been, what I am training in
          now, and where I am heading — as goals, not promises.
        </p>
      </PageHero>

      {/* Current primary focus */}
      <section className="bg-surface/50 py-16 sm:py-20">
        <div className="container-site">
          <Reveal className="mx-auto max-w-4xl">
            <article className="card border-gold/40 p-6 sm:p-10">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-accent">
                  <Search className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
                    Current Primary Focus
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink">
                    {currentFocus.title},{" "}
                    <span className="font-script text-[1.3em] font-semibold leading-[0.95] tracking-normal text-gold">
                      In Training
                    </span>
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-muted">{currentFocus.status}</p>
                  <p className="mt-4 leading-relaxed text-muted">{currentFocus.description}</p>
                </div>
              </div>
              <h3 className="mt-8 font-display text-sm font-bold uppercase tracking-[0.14em] text-ink">
                What I Am Practising Now
              </h3>
              <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {currentFocus.practising.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[15px] text-muted">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Journey stages */}
      <section className="py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="The Journey So Far"
            title="Stage by"
            script="Stage"
            description="No dressed-up milestones — just the real stages, in order."
          />
          <ol className="relative mx-auto max-w-3xl space-y-6 border-l-2 border-line pl-6 sm:pl-10">
            {journeyStages.map((stage, index) => (
              <li key={stage.title} className="relative">
                <span
                  className={`absolute -left-[31px] top-7 h-3.5 w-3.5 rounded-full border-2 border-bg sm:-left-[47px] ${
                    index === journeyStages.length - 1 ? "bg-gold" : "bg-accent/50"
                  }`}
                  aria-hidden="true"
                />
                <Reveal delay={index * 0.05}>
                  <article className="card p-6 sm:p-7">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
                      {stage.period}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-extrabold tracking-tight text-ink">
                      {stage.title}
                    </h3>
                    <p className="mt-2.5 leading-relaxed text-muted">{stage.description}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Hands-on labs */}
      <section className="bg-surface/50 py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Hands-On Labs"
            title="Learning by"
            script="Building"
            description="The labs where I practise — honestly labelled as learning projects, not client work."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {learningProjects.map((project, index) => (
              <Reveal key={project.title} delay={(index % 2) * 0.08} className="h-full">
                <article className="card flex h-full items-start gap-4 p-6 transition hover:border-accent/50">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-accent2/20 text-accent">
                    <FlaskConical className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-ink">
                      {project.title}
                      <span className="ml-2 align-middle text-xs font-bold uppercase tracking-[0.14em] text-accent">
                        {project.status}
                      </span>
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {project.learningFocus ?? project.description}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies">
                      {project.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-line bg-surface/80 px-2.5 py-1 text-xs font-semibold text-muted"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8 text-center">
            <a
              href="/projects"
              className="inline-flex items-center gap-1.5 font-semibold text-accent underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink"
            >
              See all my projects and labs
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* How I learn + next goals */}
      <section className="py-16 sm:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal>
              <span className="eyebrow">How I Learn</span>
              <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
                Focused, Daily,{" "}
                <span className="font-script text-[1.3em] font-semibold leading-[0.95] tracking-normal text-gold">
                  Honest
                </span>
              </h2>
            </Reveal>
            <ul className="mt-8 space-y-4">
              {howILearn.map((item, index) => (
                <li key={item.title}>
                  <Reveal delay={index * 0.05}>
                    <article className="card p-5 sm:p-6">
                      <h3 className="font-display font-bold text-ink">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
            <Reveal className="mt-6">
              <a
                href="/skills"
                className="inline-flex items-center gap-1.5 font-semibold text-accent underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink"
              >
                See my skills and their honest labels
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <span className="eyebrow">Next Goals</span>
              <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
                Where I Am{" "}
                <span className="font-script text-[1.3em] font-semibold leading-[0.95] tracking-normal text-gold">
                  Heading
                </span>
              </h2>
              <p className="mt-4 leading-relaxed text-muted">
                These are goals I am working toward — shared openly, without promised dates or
                results.
              </p>
            </Reveal>
            <ul className="mt-8 space-y-4">
              {nextGoals.map((goal, index) => (
                <li key={goal.title}>
                  <Reveal delay={index * 0.05}>
                    <article className="card flex items-start gap-4 p-5 sm:p-6">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gold/15 text-accent">
                        <Target className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display font-bold text-ink">{goal.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted">
                          {goal.description}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaStrip />
    </>
  );
}
