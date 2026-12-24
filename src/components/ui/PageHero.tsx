import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  script: string;
  children?: ReactNode;
}

/** Centered subpage hero in the approved cream/gold style. */
export function PageHero({ eyebrow, title, script, children }: PageHeroProps) {
  return (
    <section className="pt-[88px]">
      <div className="container-site pb-14 pt-14 text-center sm:pt-20">
        <Reveal className="mx-auto max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">{eyebrow}</p>
          <h1 className="mt-4 font-display text-[2.75rem] font-extrabold leading-[1.06] tracking-tight text-ink sm:text-6xl">
            {title}
            <span className="block font-script text-[1.32em] font-semibold leading-[0.95] tracking-normal text-gold">
              {script}
            </span>
          </h1>
          {children}
        </Reveal>
      </div>
    </section>
  );
}
