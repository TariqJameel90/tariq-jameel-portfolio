import { ArrowRight, ArrowUpRight, Check, CheckCircle2, FlaskConical, Globe } from "lucide-react";
import type { Project } from "@/data/projects";

export function FeaturedProjectCard({ project, detailed = false }: { project: Project; detailed?: boolean }) {
  return (
    <article className="card group flex h-full flex-col overflow-hidden transition hover:border-accent/50">
      <div className="relative overflow-hidden bg-gradient-to-br from-accent/25 via-surface to-accent2/25 px-7 py-9">
        <div className="hero-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative flex items-start justify-between gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-bg/60 text-accent">
            <Globe className="h-6 w-6" aria-hidden="true" />
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            {project.status}
          </span>
        </div>
        <p className="relative mt-6 font-display text-sm font-bold uppercase tracking-[0.16em] text-muted">
          {project.category}
        </p>
        <p className="relative mt-1 font-display text-2xl font-extrabold text-ink">
          {project.domain}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-7">
        <h3 className="font-display text-xl font-bold text-ink">{project.title}</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">{project.description}</p>
        <p className="mt-3 text-sm font-semibold text-ink">{project.role}</p>

        {detailed && project.highlights ? (
          <ul className="mt-5 space-y-2.5">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <ul className="mb-7 mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>

        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={
              detailed
                ? "mt-auto inline-flex items-center gap-2.5 self-start rounded-full bg-gold px-7 py-3.5 font-display text-base font-bold text-[#241b08] shadow-glow transition hover:brightness-105"
                : "mt-auto inline-flex items-center gap-1.5 self-start font-display text-sm font-bold text-accent transition hover:gap-2.5"
            }
          >
            Visit live website
            {detailed ? (
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            ) : (
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            )}
          </a>
        ) : null}
      </div>
    </article>
  );
}

export function LearningProjectCard({ project }: { project: Project }) {
  return (
    <article className="card flex h-full flex-col p-6 transition hover:border-accent2/50">
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent2/10 text-accent2">
          <FlaskConical className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="rounded-full border border-accent2/40 bg-accent2/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-accent2">
          {project.status}
        </span>
      </div>
      <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-muted">
        {project.category}
      </p>
      <h3 className="mt-1.5 font-display text-lg font-bold text-ink">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
      {project.learningFocus ? (
        <p className="mt-3 text-sm leading-relaxed text-muted">
          <strong className="font-display font-bold text-ink">Practising: </strong>
          {project.learningFocus}
        </p>
      ) : null}
      <ul className="mt-auto flex flex-wrap gap-1.5 pt-4" aria-label="Technologies used">
        {project.technologies.map((tech) => (
          <li
            key={tech}
            className="rounded-full border border-line bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-muted"
          >
            {tech}
          </li>
        ))}
      </ul>
    </article>
  );
}
