import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight,
  Briefcase,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Search,
} from "lucide-react";
import { aboutContent } from "@/data/about";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { featuredProjects } from "@/data/projects";
import { CtaStrip } from "@/components/ui/CtaStrip";
import { Reveal } from "@/components/ui/Reveal";
import { SocialLinks } from "@/components/ui/SocialLinks";

const description =
  "About Tariq Jameel — WordPress & Web Developer and Local SEO Specialist in Pakistan, working in DevOps at Inara Technologies. Builder of the Ilm Spring and RAXHA Technologies websites.";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About",
  description,
  openGraph: {
    type: "website",
    url: "/about",
    title: "About Tariq Jameel — WordPress & Web Developer",
    description,
    siteName: "Tariq Jameel Portfolio",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Tariq Jameel — WordPress & Web Developer",
    description,
  },
};

function StoryHeading({
  eyebrow,
  title,
  script,
}: {
  eyebrow: string;
  title: string;
  script: string;
}) {
  return (
    <>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
        {title}{" "}
        <span className="font-script text-[1.3em] font-semibold leading-[0.95] tracking-normal text-gold">
          {script}
        </span>
      </h2>
    </>
  );
}

export default function AboutPage() {
  const timeline = [...experience].reverse();

  return (
    <>
      {/* Hero — portrait layout identical to the homepage hero on laptop/desktop */}
      <section className="relative overflow-hidden pt-[88px] lg:h-[100svh] lg:min-h-[620px] lg:pt-0">
        <div className="pointer-events-none absolute bottom-0 right-0 top-[96px] hidden w-[47%] lg:block">
          <Image
            src={profile.portrait}
            alt={profile.portraitAlt}
            fill
            priority
            sizes="47vw"
            className="-scale-x-100 object-cover object-[50%_0%]"
            style={{
              maskImage:
                "linear-gradient(to left, transparent 0%, black 32%), linear-gradient(to top, transparent 0%, black 10%)",
              maskComposite: "intersect",
              WebkitMaskImage:
                "linear-gradient(to left, transparent 0%, black 32%), linear-gradient(to top, transparent 0%, black 10%)",
              WebkitMaskComposite: "source-in",
            }}
          />
        </div>

        <div className="container-site relative lg:mx-auto lg:flex lg:h-full lg:w-full lg:max-w-[1600px] lg:flex-col lg:px-[6vw]">
          <div className="max-w-[620px] pb-10 pt-10 sm:pt-12 lg:flex lg:h-full lg:max-w-[600px] lg:flex-col lg:justify-center lg:pb-[4svh] lg:pt-[88px]">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">
                {aboutContent.eyebrow}
              </p>
              <h1 className="mt-4 font-display text-[2.75rem] font-extrabold leading-[1.06] tracking-tight text-ink sm:text-6xl">
                {aboutContent.headingStart}
                <span className="block font-script text-[1.32em] font-semibold leading-[0.95] tracking-normal text-gold">
                  {aboutContent.headingScript}
                </span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-7 max-w-[540px] text-lg leading-relaxed text-muted">
                {aboutContent.intro}
              </p>
              <p className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                {profile.location}
                <span className="mx-1 text-line" aria-hidden="true">
                  |
                </span>
                {profile.currentRole}
              </p>
            </Reveal>
          </div>

          <div className="relative -mx-5 mt-4 h-[410px] sm:-mx-8 sm:h-[480px] lg:hidden">
            <Image
              src={profile.portrait}
              alt={profile.portraitAlt}
              fill
              priority
              sizes="100vw"
              className="-scale-x-100 object-cover object-[50%_12%]"
            />
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-bg to-transparent"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      {/* What I do now */}
      <section className="py-12 sm:py-16">
        <div className="container-site">
          <Reveal className="max-w-3xl">
            <StoryHeading
              eyebrow={aboutContent.whatIDo.eyebrow}
              title={aboutContent.whatIDo.title}
              script={aboutContent.whatIDo.script}
            />
            {aboutContent.whatIDo.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="mt-5 leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.title} delay={index * 0.08} className="h-full">
                <article className="card flex h-full flex-col p-6 transition hover:border-accent/50 sm:p-7">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                    {project.category} · {project.status}
                  </p>
                  <h3 className="mt-3 font-display text-xl font-bold text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>
                  <p className="mt-3 text-sm font-semibold text-ink">{project.role}</p>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 font-semibold text-accent underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink"
                    >
                      Visit {project.domain}
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Where I work */}
      <section className="bg-surface/50 py-12 sm:py-16">
        <div className="container-site grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <StoryHeading
              eyebrow={aboutContent.whereIWork.eyebrow}
              title={aboutContent.whereIWork.title}
              script={aboutContent.whereIWork.script}
            />
            <p className="mt-5 leading-relaxed text-muted">{aboutContent.whereIWork.intro}</p>
          </Reveal>

          <ol className="relative space-y-6 border-l border-line pl-8">
            {timeline.map((item, index) => (
              <li key={item.role} className="relative">
                <span
                  className="absolute -left-[49px] top-5 flex h-9 w-9 items-center justify-center rounded-full border border-accent/40 bg-card text-accent"
                  aria-hidden="true"
                >
                  <Briefcase className="h-4 w-4" />
                </span>
                <Reveal delay={index * 0.08}>
                  <article className="card p-6">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-bold text-accent">
                        {item.period}
                      </span>
                      {item.current ? (
                        <span className="rounded-full border border-emerald-600/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-800 dark:border-emerald-400/30 dark:text-emerald-300">
                          Current role
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-ink">{item.role}</h3>
                    <p className="mt-1 font-display text-sm font-bold text-accent">
                      {item.company}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Learning + background */}
      <section className="py-12 sm:py-16">
        <div className="container-site grid gap-5 lg:auto-rows-fr lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal className="h-full">
            <article className="card flex h-full flex-col p-6 sm:p-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-accent2/20 text-accent">
                <Search className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="mt-5">
                <StoryHeading
                  eyebrow={aboutContent.learning.eyebrow}
                  title={aboutContent.learning.title}
                  script={aboutContent.learning.script}
                />
              </div>
              {aboutContent.learning.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="mt-5 leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
              <a
                href="/skills"
                className="mt-auto inline-flex pt-6 items-center gap-1.5 font-semibold text-accent underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink"
              >
                See my skills and technologies
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          </Reveal>

          <Reveal delay={0.08} className="h-full">
            <article className="card flex h-full flex-col p-6 sm:p-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-accent2/20 text-accent">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="mt-5">
                <StoryHeading
                  eyebrow={aboutContent.background.eyebrow}
                  title={aboutContent.background.title}
                  script={aboutContent.background.script}
                />
              </div>
              <p className="mt-5 font-display font-bold text-ink">
                {profile.education.institution}
                <span className="ml-2 text-sm font-semibold text-accent">
                  {profile.education.period}
                </span>
              </p>
              {aboutContent.background.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="mt-3 leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
              <a
                href="/learning-journey"
                className="mt-auto inline-flex items-center gap-1.5 pt-6 font-semibold text-accent underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink"
              >
                See my learning journey
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          </Reveal>
        </div>
      </section>

      {/* How I work + quick facts */}
      <section className="bg-surface/50 py-12 sm:py-16">
        <div className="container-site">
          <Reveal className="mx-auto mb-10 max-w-2xl text-center">
            <span className="eyebrow">How I Work</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
              Simple Values,{" "}
              <span className="font-script text-[1.3em] font-semibold leading-[0.95] tracking-normal text-gold">
                Kept Every Day
              </span>
            </h2>
          </Reveal>

          <div className="grid gap-5 sm:auto-rows-fr sm:grid-cols-2 lg:grid-cols-4">
            {aboutContent.values.map((value, index) => (
              <Reveal key={value.title} delay={(index % 4) * 0.06} className="h-full">
                <article className="card h-full p-6">
                  <p
                    className="font-script text-3xl font-semibold leading-none text-gold"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </p>
                  <h3 className="mt-3 font-display text-lg font-bold text-ink">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{value.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mx-auto mt-10 max-w-3xl">
            <div className="card p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-ink">
                Quick Facts{" "}
                <span className="font-script text-[1.35em] font-semibold leading-[0.95] tracking-normal text-gold">
                  About Me
                </span>
              </h2>
              <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
                    Location
                  </dt>
                  <dd className="mt-1.5 font-semibold text-ink">{profile.location}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
                    Current Role
                  </dt>
                  <dd className="mt-1.5 font-semibold text-ink">{profile.currentRole}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
                    Current Focus
                  </dt>
                  <dd className="mt-1.5 font-semibold text-ink">{profile.currentFocus}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
                    Email
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center gap-1.5 font-semibold text-accent hover:underline"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      {profile.email}
                    </a>
                  </dd>
                </div>
              </dl>
              <div className="mt-7 border-t border-line pt-6">
                <SocialLinks withLabels />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaStrip />
    </>
  );
}
