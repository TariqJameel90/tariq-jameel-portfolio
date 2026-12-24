import { ArrowRight } from "lucide-react";
import { featuredProjects, learningProjects } from "@/data/projects";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeaturedProjectCard, LearningProjectCard } from "@/components/cards/ProjectCard";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 bg-surface/50 py-20 sm:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="Projects"
          title="Live Websites &"
          script="Learning Labs"
          description="Two completed live websites you can visit right now, plus the hands-on labs where I keep building new skills."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.1}>
              <FeaturedProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14">
          <h3 className="text-center font-display text-xl font-bold text-ink">
            Learning Projects
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-center text-sm text-muted">
            Practical labs and training work — labelled honestly as learning, not client delivery.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {learningProjects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.07}>
              <LearningProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <a
            href="/projects"
            className="inline-flex items-center gap-1.5 font-semibold text-accent underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink"
          >
            See all my work in detail
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
