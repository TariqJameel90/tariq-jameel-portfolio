import type { Metadata } from "next";
import { featuredProjects, learningProjects } from "@/data/projects";
import { FeaturedProjectCard, LearningProjectCard } from "@/components/cards/ProjectCard";
import { CtaStrip } from "@/components/ui/CtaStrip";
import { Reveal } from "@/components/ui/Reveal";

const description =
  "Work by Tariq Jameel: two completed live WordPress websites you can visit — Ilm Spring Online Quran Academy and RAXHA Technologies — plus hands-on Kubernetes, Docker, networking, and Local SEO learning labs, honestly labelled.";

export const metadata: Metadata = {
  alternates: { canonical: "/projects" },
  title: "Projects",
  description,
  openGraph: {
    type: "website",
    url: "/projects",
    title: "Projects — Tariq Jameel, Real Websites Honestly Labelled",
    description,
    siteName: "Tariq Jameel Portfolio",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects — Tariq Jameel, Real Websites Honestly Labelled",
    description,
  },
};

export default function ProjectsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-[88px]">
        <div className="container-site pb-14 pt-14 text-center sm:pt-20">
          <Reveal className="mx-auto max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">My Work</p>
            <h1 className="mt-4 font-display text-[2.75rem] font-extrabold leading-[1.06] tracking-tight text-ink sm:text-6xl">
              Real Websites,
              <span className="block font-script text-[1.32em] font-semibold leading-[0.95] tracking-normal text-gold">
                Honestly Labelled
              </span>
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted">
              Two completed live websites you can visit right now, plus the hands-on labs where I
              keep building new skills. Completed work and learning work are labelled clearly —
              nothing here is dressed up as more than it is.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Completed live projects */}
      <section className="bg-surface/50 py-16 sm:py-20">
        <div className="container-site">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <span className="eyebrow">Completed &amp; Live</span>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
              Websites You Can{" "}
              <span className="font-script text-[1.3em] font-semibold leading-[0.95] tracking-normal text-gold">
                Visit Today
              </span>
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              Both of these complete websites were built by me on WordPress. Open them and judge
              the work for yourself.
            </p>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.title} delay={index * 0.1} className="h-full">
                <FeaturedProjectCard project={project} detailed />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Learning projects */}
      <section className="py-16 sm:py-20">
        <div className="container-site">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <span className="eyebrow">Learning Projects</span>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
              Hands-On Labs,{" "}
              <span className="font-script text-[1.3em] font-semibold leading-[0.95] tracking-normal text-gold">
                Still Learning
              </span>
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              Practical labs and training work — labelled honestly as learning, not client
              delivery. This is how I build new skills: by practising, every week.
            </p>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {learningProjects.map((project, index) => (
              <Reveal key={project.title} delay={index * 0.07} className="h-full">
                <LearningProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaStrip />
    </>
  );
}
