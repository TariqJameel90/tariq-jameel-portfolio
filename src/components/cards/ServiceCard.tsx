import { ArrowUpRight, Check, LayoutTemplate, MapPin, ServerCog, Wrench } from "lucide-react";
import type { Service } from "@/data/services";
import { profile } from "@/data/profile";

export const serviceIcons: Record<Service["icon"], typeof LayoutTemplate> = {
  layout: LayoutTemplate,
  wrench: Wrench,
  mapPin: MapPin,
  server: ServerCog,
};

export const serviceStatusStyles: Record<Service["status"], string> = {
  "Available now": "border-emerald-400/30 bg-emerald-400/10 text-emerald-700 dark:text-emerald-300",
  "In training": "border-accent2/40 bg-accent2/10 text-accent2",
  "Basic assistance": "border-accent/30 bg-accent/10 text-accent",
};

export function ServiceCard({ service }: { service: Service }) {
  const Icon = serviceIcons[service.icon];

  return (
    <article className="card flex h-full flex-col p-7 transition hover:border-accent/50">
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

      <h3 className="mt-5 font-display text-xl font-bold leading-snug text-ink">{service.title}</h3>
      <p className="mt-2.5 text-sm leading-relaxed text-muted">{service.description}</p>

      <ul className="mt-5 flex-1 space-y-2.5">
        {service.items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm text-muted">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <a
        href={`mailto:${profile.email}?subject=${encodeURIComponent(`Quote request: ${service.title}`)}`}
        className="mt-7 inline-flex items-center gap-1.5 font-display text-sm font-bold text-accent transition hover:gap-2.5"
      >
        Contact for a quote
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </article>
  );
}
