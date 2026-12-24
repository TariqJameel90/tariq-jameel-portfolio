import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "This page could not be found on Tariq Jameel's portfolio website.",
};

const helpfulLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function NotFound() {
  return (
    <section className="pt-[88px]">
      <div className="container-site pb-24 pt-16 text-center sm:pt-24">
        <Reveal className="mx-auto max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">
            Error 404
          </p>
          <h1 className="mt-4 font-display text-[2.75rem] font-extrabold leading-[1.06] tracking-tight text-ink sm:text-6xl">
            This Page Could
            <span className="block font-script text-[1.32em] font-semibold leading-[0.95] tracking-normal text-gold">
              Not Be Found
            </span>
          </h1>
          <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-muted">
            The page you are looking for may have moved, or the link may have a small mistake in
            it. Here are some helpful places to go instead:
          </p>

          <nav aria-label="Helpful links" className="mt-10">
            <ul className="flex flex-wrap items-center justify-center gap-3">
              {helpfulLinks.map((link, index) =>
                index === 0 ? (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-flex items-center gap-2.5 rounded-full bg-gold px-8 py-3.5 font-display text-base font-bold text-[#241b08] shadow-glow transition hover:brightness-105"
                    >
                      {link.label}
                      <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </a>
                  </li>
                ) : (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-6 py-3.5 font-display text-base font-bold text-ink transition hover:border-accent/60 hover:text-accent"
                    >
                      {link.label}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <p className="mt-10 text-sm font-semibold uppercase tracking-[0.14em] text-ink">
            Clear work. Honest feedback. No obligation.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
