import type { Metadata } from "next";
import { ArrowRight, FlaskConical, Search } from "lucide-react";
import { learningProjects } from "@/data/projects";
import { proficiencyLegend, skillGroups } from "@/data/skills";
import { LevelBadge, SkillGroupCard } from "@/components/cards/SkillGroupCard";
import { CtaStrip } from "@/components/ui/CtaStrip";
import { Reveal } from "@/components/ui/Reveal";

const description =
  "Tariq Jameel's skills, honestly labelled — WordPress and Elementor with practical experience, Local SEO in training, and Linux, Docker, Kubernetes, and networking skills at their real levels. No percentages, no expert claims.";

export const metadata: Metadata = {
  alternates: { canonical: "/skills" },
  title: "Skills",
  description,
  openGraph: {
    type: "website",
    url: "/skills",
    title: "Skills — Tariq Jameel, Honestly Labelled",
    description,
    siteName: "Tariq Jameel Portfolio",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Skills — Tariq Jameel, Honestly Labelled",
    description,
  },
};

export default function SkillsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-[88px]">
        <div className="container-site pb-14 pt-14 text-center sm:pt-20">
          <Reveal className="mx-auto max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">
              My Skills
            </p>
            <h1 className="mt-4 font-display text-[2.75rem] font-extrabold leading-[1.06] tracking-tight text-ink sm:text-6xl">
              Practical Skills,
              <span className="block font-script text-[1.32em] font-semibold leading-[0.95] tracking-normal text-gold">
                Honestly Labelled
              </span>
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted">
              No percentages and no expert claims. Every skill below carries one of four honest
              labels, so you can see exactly what I can do today and what I am still learning.
            </p>
          </Reveal>

          {/* Current focus banner */}
          <Reveal delay={0.1} className="mx-auto mt-10 max-w-3xl">
            <div className="flex flex-col items-center gap-4 rounded-3xl border border-gold/40 bg-gold/10 px-6 py-6 text-center sm:flex-row sm:text-left">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-card text-accent">
                <Search className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="leading-relaxed text-ink">
                <strong className="font-display">Right now, I am training in Local SEO.</strong>{" "}
                <span className="text-muted">
                  It is my current primary learning focus — keyword research, on-page and
                  technical basics, Search Console, and Google Business Profile.
                </span>
              </p>
            </div>
          </Reveal>

          {/* Legend */}
          <Reveal delay={0.16} className="mx-auto mt-6 max-w-3xl">
            <div className="card p-6 text-left sm:p-7">
              <h2 className="font-display text-lg font-bold text-ink">
                What the labels{" "}
                <span className="font-script text-[1.35em] font-semibold leading-[0.95] tracking-normal text-gold">
                  Mean
                </span>
              </h2>
              <ul className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {proficiencyLegend.map((item) => (
                  <li key={item.level} className="flex flex-col items-start gap-1.5">
                    <LevelBadge level={item.level} />
                    <span className="text-sm leading-relaxed text-muted">{item.meaning}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Skill groups */}
      <section className="bg-surface/50 py-16 sm:py-20">
        <div className="container-site">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group, index) => (
              <Reveal key={group.title} delay={(index % 3) * 0.08} className="h-full">
                <SkillGroupCard group={group} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How I learn */}
      <section className="py-16 sm:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <span className="eyebrow">How I Learn</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
              Hands-On Labs,{" "}
              <span className="font-script text-[1.3em] font-semibold leading-[0.95] tracking-normal text-gold">
                Every Week
              </span>
            </h2>
            <p className="mt-5 leading-relaxed text-muted">
              I learn by building. Alongside my work and training, I set aside focused time every
              day and practise in hands-on labs — the same labs listed here, honestly labelled as
              learning projects.
            </p>
            <a
              href="/projects"
              className="mt-6 inline-flex items-center gap-1.5 font-semibold text-accent underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink"
            >
              See my projects and labs
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>

          <ul className="space-y-4">
            {learningProjects.map((project, index) => (
              <li key={project.title}>
                <Reveal delay={index * 0.06}>
                  <article className="card flex items-start gap-4 p-5 transition hover:border-accent/50 sm:p-6">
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
                        {project.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaStrip />
    </>
  );
}
