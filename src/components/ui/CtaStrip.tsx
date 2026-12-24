import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";

/** Shared closing CTA for subpages, in the homepage hero style. */
export function CtaStrip() {
  return (
    <section aria-label="Start a project" className="border-t border-line bg-surface/60">
      <div className="container-site py-14 text-center sm:py-16">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
            Have a Website in Mind?
            <span className="block font-script text-[1.3em] font-semibold leading-[0.95] tracking-normal text-gold">
              Let&rsquo;s Talk About It.
            </span>
          </h2>
          <div className="mt-8">
            <a
              href="/services"
              className="inline-flex items-center gap-2.5 rounded-full bg-gold px-9 py-4 font-display text-base font-bold text-[#241b08] shadow-glow transition hover:brightness-105"
            >
              See My Services
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-5">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 font-medium text-accent underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink"
            >
              Questions? Email me
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </p>
          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.14em] text-ink">
            Clear work. Honest feedback. No obligation.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
