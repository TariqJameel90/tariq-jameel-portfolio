import { ArrowRight } from "lucide-react";
import { skillGroups } from "@/data/skills";
import { SkillGroupCard } from "@/components/cards/SkillGroupCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 bg-surface/50 py-12 sm:py-16">
      <div className="container-site">
        <SectionHeading
          eyebrow="Featured Skills"
          title="Skills &"
          script="Technologies"
          description="The technologies and tools I work with — WordPress, Local SEO, Linux, Docker, networking, and more."
        />

        <div className="grid gap-5 sm:auto-rows-fr sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={(index % 3) * 0.08} className="h-full">
              <SkillGroupCard group={group} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-7 text-center">
          <a
            href="/skills"
            className="inline-flex items-center gap-1.5 font-semibold text-accent underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink"
          >
            See all my skills and technologies
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
