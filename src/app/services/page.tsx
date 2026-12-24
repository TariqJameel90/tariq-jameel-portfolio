import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Check, Info, Users } from "lucide-react";
import { notOfferedYet, processSteps, services } from "@/data/services";
import { profile } from "@/data/profile";
import { serviceIcons, serviceStatusStyles } from "@/components/cards/ServiceCard";
import { CtaStrip } from "@/components/ui/CtaStrip";
import { Reveal } from "@/components/ui/Reveal";

const description =
  "Services by Tariq Jameel: complete WordPress website development and website maintenance available now, Local SEO in training, and basic Linux & Docker assistance. Contact for a quote.";

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: "Services",
  description,
  openGraph: {
    type: "website",
    url: "/services",
    title: "Services — Tariq Jameel, WordPress Websites",
    description,
    siteName: "Tariq Jameel Portfolio",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Services — Tariq Jameel, WordPress Websites",
    description,
  },
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-[88px]">
        <div className="container-site pb-10 pt-10 text-center sm:pt-14">
          <Reveal className="mx-auto max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">
              My Services
            </p>
            <h1 className="mt-4 font-display text-[2.75rem] font-extrabold leading-[1.06] tracking-tight text-ink sm:text-6xl">
              Websites That Help Customers
              <span className="block font-script text-[1.32em] font-semibold leading-[0.95] tracking-normal text-gold">
                Trust Your Business
              </span>
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted">
              Clear, practical WordPress websites. What is available now, and what I am still
              training in, is stated plainly — so you always know exactly what you are hiring.
            </p>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-ink">
              No listed prices — every project is quoted for its own scope.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Service details */}
      <section className="bg-surface/50 py-12 sm:py-16">
        <div className="container-site space-y-6">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon];
            return (
              <Reveal key={service.title} delay={index * 0.06}>
                <article className="card p-7 transition hover:border-accent/50 sm:p-9">
                  <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
                    <div className="flex flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-accent2/20 text-accent">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <span
                          className={`rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${serviceStatusStyles[service.status]}`}
                        >
                          {service.status}
                        </span>
                      </div>
                      <h2 className="mt-5 font-display text-2xl font-extrabold leading-snug tracking-tight text-ink sm:text-3xl">
                        {service.title}
                      </h2>
                      <p className="mt-3 leading-relaxed text-muted">{service.longDescription}</p>

                      <p className="mt-5 flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                        <Users className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        <span>
                          <strong className="font-display font-bold text-ink">Who it is for: </strong>
                          {service.whoItsFor}
                        </span>
                      </p>

                      {service.proofLinks ? (
                        <div className="mt-5">
                          <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
                            Live websites I built
                          </p>
                          <ul className="mt-2.5 space-y-1.5">
                            {service.proofLinks.map((link) => (
                              <li key={link.href}>
                                <a
                                  href={link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 font-semibold text-accent underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink"
                                >
                                  {link.label}
                                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}

                      <div className="mt-auto pt-7">
                        <a
                          href={`mailto:${profile.email}?subject=${encodeURIComponent(`Quote request: ${service.title}`)}`}
                          className="inline-flex items-center gap-2.5 rounded-full bg-gold px-8 py-3.5 font-display text-base font-bold text-[#241b08] shadow-glow transition hover:brightness-105"
                        >
                          Contact for a quote
                          <ArrowRight className="h-5 w-5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>

                    <div className="flex flex-col rounded-3xl border border-line bg-surface/60 p-6 sm:p-7">
                      <h3 className="font-display text-lg font-bold text-ink">
                        What is{" "}
                        <span className="font-script text-[1.35em] font-semibold leading-[0.95] tracking-normal text-gold">
                          Included
                        </span>
                      </h3>
                      <ul className="mt-5 flex flex-1 flex-col justify-evenly gap-3">
                        {service.includes.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* How working with me works */}
      <section className="py-12 sm:py-16">
        <div className="container-site">
          <Reveal className="mx-auto mb-10 max-w-2xl text-center">
            <span className="eyebrow">How It Works</span>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
              Working With Me,{" "}
              <span className="font-script text-[1.3em] font-semibold leading-[0.95] tracking-normal text-gold">
                Step by Step
              </span>
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              A simple, clear process — you know what is happening at every step, in plain words.
            </p>
          </Reveal>

          <ol className="grid gap-5 sm:auto-rows-fr sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 0.08} className="h-full">
                  <article className="card h-full p-6 transition hover:border-accent/50 sm:p-7">
                    <span className="font-script text-5xl font-semibold leading-none text-gold">
                      {index + 1}
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold leading-snug text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">{step.description}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>

          {/* Honesty box */}
          <Reveal className="mx-auto mt-10 max-w-3xl">
            <div className="rounded-3xl border border-gold/40 bg-gold/10 px-6 py-7 sm:px-8">
              <h3 className="flex items-center gap-2.5 font-display text-lg font-bold text-ink">
                <Info className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                What I do not offer{" "}
                <span className="font-script text-[1.35em] font-semibold leading-[0.95] tracking-normal text-gold">
                  Yet
                </span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Honesty saves us both time. These are outside what I offer right now — if your
                project needs one of them, I will tell you clearly instead of taking it on.
              </p>
              <ul className="mt-4 space-y-2.5">
                {notOfferedYet.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaStrip />
    </>
  );
}
