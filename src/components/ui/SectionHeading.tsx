import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  script?: string;
  description?: string;
}

export function SectionHeading({ eyebrow, title, script, description }: SectionHeadingProps) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
        {title}
        {script ? (
          <span className="font-script text-[1.3em] font-semibold leading-[0.95] tracking-normal text-gold">
            {" "}
            {script}
          </span>
        ) : null}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-muted">{description}</p>
      ) : null}
    </Reveal>
  );
}
