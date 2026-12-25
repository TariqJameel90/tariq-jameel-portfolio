import type { Metadata } from "next";
import { ArrowRight, FlaskConical, Search } from "lucide-react";
import { learningProjects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { SkillGroupCard } from "@/components/cards/SkillGroupCard";
import { CtaStrip } from "@/components/ui/CtaStrip";
import { Reveal } from "@/components/ui/Reveal";

const description =
  "Technologies Tariq Jameel works with: WordPress, Elementor, Local SEO, Linux, Docker, Kubernetes, networking, programming tools, and AI tools.";

export const metadata: Metadata = {
  alternates: { canonical: "/skills" },
  title: "Skills",
  description,
  openGraph: {
    type: "website",
    url: "/skills",
    title: "Skills & Technologies — Tariq Jameel",
    description,
    siteName: "Tariq Jameel Portfolio",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Skills & Technologies — Tariq Jameel",
    description,
  },
};

export default function SkillsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-[88px]">
        <div className="container-site pb-8 pt-8 text-center sm:pb-10 sm:pt-12">
          <Reveal className="mx-auto max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">
              My Skills
            </p>
            <h1 className="mt-3 font-display text-[2.75rem] font-extrabold leading-[1.06] tracking-tight text-ink sm:text-6xl">
              Skills &amp;
              <span className="block font-script text-[1.32em] font-semibold leading-[0.95] tracking-normal text-gold">
                Technologies
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              The technologies and tools I work with — from WordPress websites to Linux,
              networking, and Local SEO.
            </p>
          </Reveal>

          {/* Current focus banner */}
          <Reveal delay={0.1} className="mx-auto mt-6 max-w-3xl">
            <div className="flex flex-col items-center gap-3.5 rounded-3xl border border-gold/40 bg-gold/10 px-5 py-4 sm:px-6 text-center sm:flex-row sm:text-left">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-card text-accent">
                <Search className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="leading-relaxed text-ink">
                <strong className="font-display">Local SEO is a core part of my work.</strong>{" "}
                <span className="text-muted">
                  Keyword research, on-page and
                  technical SEO, Search Console, and Google Business Profile — the work I do to help local businesses get found on Google.
                </span>
              </p>
            </div>
          </Reveal>

        </div>
      </section>

      {/* Skill groups */}
      <section className="bg-surface/50 py-10 sm:py-12">
        <div className="container-site">
          <div className="grid gap-5 sm:auto-rows-fr sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group, index) => (
              <Reveal key={group.title} delay={(index % 3) * 0.08} className="h-full">
                <SkillGroupCard group={group} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How I learn */}
      <section className="py-10 sm:py-12">
        <div className="container-site grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <Reveal>
            <span className="eyebrow">How I Learn</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
              Hands-On Labs,{" "}
              <span className="font-script text-[1.3em] font-semibold leading-[0.95] tracking-normal text-gold">
                Every Week
              </span>
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              I learn by building. Alongside my work, I set aside focused time every
              day and practise in hands-on labs — the same labs listed here as learning
              projects.
            </p>
            <a
              href="/projects"
              className="mt-5 inline-flex items-center gap-1.5 font-semibold text-accent underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink"
            >
              See my projects and labs
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>

          <ul className="space-y-3">
            {learningProjects.map((project, index) => (
              <li key={project.title}>
                <Reveal delay={index * 0.06}>
                  <article className="card flex items-start gap-3.5 p-4 sm:p-5 transition hover:border-accent/50">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-accent2/20 text-accent">
                      <FlaskConical className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-ink">
                        {project.title}
                        <span className="ml-2 align-middle text-xs font-bold uppercase tracking-[0.14em] text-accent">
                          {project.status}
                        </span>
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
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
