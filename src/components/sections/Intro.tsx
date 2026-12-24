import { BookOpenCheck, Globe, GraduationCap, Layers } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";

const pillars = [
  {
    Icon: Globe,
    title: "Web Development",
    text: "Complete WordPress websites for businesses — from first layout to a live, working site.",
  },
  {
    Icon: BookOpenCheck,
    title: "Local SEO, in Training",
    text: "Learning how local businesses get found on Google, through audits, keyword research, and on-page practice.",
  },
  {
    Icon: Layers,
    title: "Linux & DevOps",
    text: "Hands-on with Linux, Docker, and Kubernetes labs while training as a DevOps Trainee at Inara Technologies.",
  },
];

export function Intro() {
  return (
    <section id="about" className="scroll-mt-24 py-14 sm:py-16">
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <Reveal>
          <span className="eyebrow">About Me</span>
          <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
            Technology, Learning &amp;{" "}
            <span className="font-script text-[1.3em] font-semibold leading-[0.95] tracking-normal text-gold">
              Practical Solutions
            </span>
          </h2>
          {profile.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="mt-5 leading-relaxed text-muted">
              {paragraph}
            </p>
          ))}

          <div className="card mt-8 flex items-start gap-4 p-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display font-bold text-ink">
                {profile.education.institution}
                <span className="ml-2 text-sm font-semibold text-accent">
                  {profile.education.period}
                </span>
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{profile.education.note}</p>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col justify-center gap-4">
          {pillars.map(({ Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 0.08}>
              <article className="card group flex items-start gap-4 p-6 transition hover:border-accent/50">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-accent2/20 text-accent">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
