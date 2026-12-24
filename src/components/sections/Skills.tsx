import { ArrowRight } from "lucide-react";
import { skillGroups } from "@/data/skills";
import { SkillGroupCard } from "@/components/cards/SkillGroupCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 bg-surface/50 py-20 sm:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="Featured Skills"
          title="Honest Skills,"
          script="Clearly Labelled"
          description="No inflated percentages. Every technology is labelled by my real level — practical experience, basic knowledge, learning, or exploring."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={(index % 3) * 0.08}>
              <SkillGroupCard group={group} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <a
            href="/skills"
            className="inline-flex items-center gap-1.5 font-semibold text-accent underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink"
          >
            See all my skills and what each label means
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
