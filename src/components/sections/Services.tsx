import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/cards/ServiceCard";

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-14 sm:py-16">
      <div className="container-site">
        <SectionHeading
          eyebrow="Services"
          title="What I Can Do"
          script="For You"
          description="WordPress development, maintenance, and Local SEO — clear, practical work, stated plainly so you always know exactly what you are hiring."
        />
        <div className="grid gap-5 sm:auto-rows-fr sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.08} className="h-full">
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 text-center">
          <a
            href="/services"
            className="inline-flex items-center gap-1.5 font-semibold text-accent underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink"
          >
            See all services in detail
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
