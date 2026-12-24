import type { Metadata } from "next";
import { ArrowRight, Briefcase, Check, ExternalLink, GraduationCap } from "lucide-react";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { featuredProjects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { CtaStrip } from "@/components/ui/CtaStrip";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const description =
  "Tariq Jameel's experience — WordPress / Web Development Internship at Inara Technologies from February 2026, DevOps Trainee since May 2026, and two complete live WordPress websites built by him.";

export const metadata: Metadata = {
  alternates: { canonical: "/experience" },
  title: "Experience",
  description,
  openGraph: {
    type: "website",
    url: "/experience",
    title: "Experience — Tariq Jameel",
    description,
    siteName: "Tariq Jameel Portfolio",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Experience — Tariq Jameel",
    description,
  },
};

export default function ExperiencePage() {
  const timeline = [...experience].reverse();

  return (
    <>
      <PageHero eyebrow="My Experience" title="Learning by" script="Doing Real Work">
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted">
          My experience is young, and I say so plainly. What I have is real: complete websites
          built and live, a role that grew from WordPress internship to DevOps training, and
          focused learning every day.
        </p>
      </PageHero>

      {/* Timeline */}
      <section className="bg-surface/50 py-12 sm:py-16">
        <div className="container-site">
          <SectionHeading
            eyebrow="Where I Work"
            title="Inara Technologies,"
            script="Step by Step"
            description="One company, two roles — from building WordPress websites to training in Linux and DevOps."
          />

          <ol className="relative mx-auto max-w-3xl space-y-6 border-l-2 border-line pl-6 sm:pl-10">
            {timeline.map((item, index) => (
              <li key={`${item.role}-${item.period}`} className="relative">
                <span
                  className={`absolute -left-[31px] top-7 h-3.5 w-3.5 rounded-full border-2 border-bg sm:-left-[47px] ${
                    item.current ? "bg-gold" : "bg-accent/50"
                  }`}
                  aria-hidden="true"
                />
                <Reveal delay={index * 0.08}>
                  <article className="card p-6 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
                          {item.role}
                        </h3>
                        <p className="mt-1 inline-flex items-center gap-1.5 font-semibold text-accent">
                          <Briefcase className="h-4 w-4" aria-hidden="true" />
                          {item.company}
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] ${
                          item.current
                            ? "bg-gold/15 text-accent"
                            : "bg-surface text-muted"
                        }`}
                      >
                        {item.period}
                        {item.current ? " · Current" : ""}
                      </span>
                    </div>
                    <p className="mt-4 leading-relaxed text-muted">{item.description}</p>
                    {item.focusAreas ? (
                      <>
                        <h4 className="mt-6 font-display text-sm font-bold uppercase tracking-[0.14em] text-ink">
                          Focus Areas
                        </h4>
                        <ul className="mt-3 space-y-2.5">
                          {item.focusAreas.map((area) => (
                            <li key={area} className="flex items-start gap-2.5 text-[15px] text-muted">
                              <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                              <span>{area}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : null}
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Proof */}
      <section className="py-12 sm:py-16">
        <div className="container-site">
          <SectionHeading
            eyebrow="The Proof"
            title="Two Live Websites,"
            script="Built by Me"
            description="Experience you can check yourself — both of these complete websites were built by me on WordPress and are live today."
          />
          <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.title} delay={index * 0.08} className="h-full">
                <article className="card flex h-full flex-col p-6 sm:p-7">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
                    {project.category} · {project.status}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-extrabold tracking-tight text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-muted">
                    {project.description}
                  </p>
                  <p className="mt-3 text-sm font-semibold text-ink">{project.role}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-accent underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink"
                      >
                        {project.domain}
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}
                    <a
                      href="/projects"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted transition hover:text-accent"
                    >
                      Project details
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Education + skills snapshot */}
      <section className="bg-surface/50 py-12 sm:py-16">
        <div className="container-site grid gap-5 lg:grid-cols-2">
          <Reveal className="h-full">
            <article className="card flex h-full flex-col p-6 sm:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-accent2/20 text-accent">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-ink">
                Education,{" "}
                <span className="font-script text-[1.3em] font-semibold leading-[0.95] tracking-normal text-gold">
                  My Background
                </span>
              </h2>
              <p className="mt-4 font-display text-lg font-bold text-ink">
                {profile.education.institution}
                <span className="ml-2 align-middle text-sm font-semibold text-muted">
                  {profile.education.period}
                </span>
              </p>
              <p className="mt-2.5 leading-relaxed text-muted">
                {profile.education.note} It is part of who I am, and it shapes how I work —
                patience, honesty, and care in every project.
              </p>
              <dl className="mt-7 space-y-4 border-t border-line/60 pt-6">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Institution</dt>
                  <dd className="text-right font-semibold text-ink">{profile.education.institution}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Period</dt>
                  <dd className="text-right font-semibold text-ink">{profile.education.period}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Location</dt>
                  <dd className="text-right font-semibold text-ink">{profile.location}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Current role</dt>
                  <dd className="text-right font-semibold text-ink">{profile.currentRole}</dd>
                </div>
              </dl>
              <a
                href="/about"
                className="mt-auto inline-flex items-center gap-1.5 pt-6 font-semibold text-accent underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink"
              >
                More about me
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          </Reveal>

          <Reveal delay={0.08} className="h-full">
            <article className="card flex h-full flex-col p-6 sm:p-8">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink">
                Skills at a{" "}
                <span className="font-script text-[1.3em] font-semibold leading-[0.95] tracking-normal text-gold">
                  Glance
                </span>
              </h2>
              <ul className="mt-5 flex flex-1 flex-col justify-evenly gap-3">
                {skillGroups.map((group) => (
                  <li
                    key={group.title}
                    className="flex items-baseline justify-between gap-4 border-b border-line/60 pb-3 last:border-b-0 last:pb-0"
                  >
                    <span className="font-semibold text-ink">{group.title}</span>
                    <span className="text-right text-sm text-muted">
                      {group.skills.map((s) => s.name).join(", ")}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href="/skills"
                className="mt-6 inline-flex items-center gap-1.5 font-semibold text-accent underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink"
              >
                See all my skills and technologies
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          </Reveal>
        </div>
      </section>

      <CtaStrip />
    </>
  );
}
