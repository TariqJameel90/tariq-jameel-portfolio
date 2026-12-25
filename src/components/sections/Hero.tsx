import Image from "next/image";
import { ArrowRight, Award } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";

export function Hero() {
  return (
    <>
      {/* Hero sized to the reference layout: the whole hero — headline,
          subtext, button, caps line and portrait — fits the first screen. */}
      <section
        id="top"
        className="relative overflow-hidden pt-[88px] lg:h-[100svh] lg:pt-0 lg:min-h-[620px]"
      >
        {/* Large portrait on the right, fading into the cream background */}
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

        <div className="relative mx-auto flex w-full max-w-[1600px] flex-col px-5 sm:px-8 lg:h-full lg:px-[6vw]">
          <div className="flex max-w-[600px] flex-col pb-10 pt-6 sm:pt-10 lg:h-full lg:justify-center lg:pb-[4svh] lg:pt-[88px]">
            <Reveal>
              <h1 className="font-display text-[clamp(2.3rem,10vw,2.9rem)] font-extrabold leading-[1.08] tracking-tight text-ink lg:text-[clamp(2.6rem,min(4.15vw,7.4svh),3.9rem)]">
                A Complete
                <span className="block font-script text-[1.28em] font-semibold leading-[0.95] tracking-normal text-gold">
                  WordPress Website
                </span>
                for Your Business or Brand
              </h1>
            </Reveal>

            {/* Portrait inside the first screen on mobile, right after the headline */}
            <div className="relative -mx-5 mt-2 h-[38svh] min-h-[300px] sm:-mx-8 lg:hidden">
              <Image
                src={profile.portrait}
                alt={profile.portraitAlt}
                fill
                priority
                sizes="100vw"
                className="-scale-x-100 object-cover object-[50%_20%]"
              />
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-bg to-transparent"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-bg to-transparent"
                aria-hidden="true"
              />
            </div>

            <Reveal delay={0.1}>
              <p className="mt-3 text-[1.05rem] font-semibold leading-relaxed text-ink lg:mt-[3.2svh] lg:text-[clamp(1rem,min(1.35vw,2.3svh),1.22rem)]">
                You don&rsquo;t need a complicated website.
                <span className="block">
                  You need a clear, professional website that helps customers trust your business.
                </span>
              </p>
              <p className="mt-3 font-display text-[1.05rem] font-bold text-ink lg:mt-[2.4svh] lg:max-w-[520px] lg:text-[clamp(1rem,min(1.35vw,2.3svh),1.22rem)]">
                WordPress Development, Maintenance &amp; Local SEO
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-4 lg:mt-[3.4svh]">
                <a
                  href="/services"
                  className="inline-flex items-center gap-2.5 rounded-full bg-gold px-8 py-3.5 font-display text-[15px] font-bold text-[#241b08] shadow-glow transition hover:brightness-105"
                >
                  See My Services
                  <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-4 lg:mt-[2svh]">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 text-[15px] font-medium text-accent underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink"
                >
                  Questions? Email me
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </p>
              <p className="mt-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink lg:mt-[2.8svh]">
                Clear work. Honest feedback. No obligation.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section aria-label="Why work with Tariq" className="border-y border-line bg-surface/60">
        <div className="container-site grid items-center gap-10 py-12 sm:py-14 md:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">
              Why Tariq?
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-[2.75rem]">
              Real Websites.
              <span className="block font-script text-[1.3em] font-semibold leading-[0.95] tracking-normal text-gold">
                An Honest Perspective.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex items-start gap-5">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-line bg-card text-ink">
                <Award className="h-7 w-7" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-xl font-bold text-ink">Two Live Websites</p>
                <p className="mt-1.5 leading-relaxed text-muted">
                  Ilm Spring and RAXHA Technologies — both built by me on WordPress.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
