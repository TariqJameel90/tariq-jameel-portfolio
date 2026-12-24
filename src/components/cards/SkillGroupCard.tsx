import { Braces, Code2, Network, Search, Sparkles, TerminalSquare } from "lucide-react";
import type { SkillGroup } from "@/data/skills";

const icons: Record<SkillGroup["icon"], typeof Code2> = {
  code: Code2,
  search: Search,
  terminal: TerminalSquare,
  network: Network,
  braces: Braces,
  sparkles: Sparkles,
};

export function SkillGroupCard({ group }: { group: SkillGroup }) {
  const Icon = icons[group.icon];
  return (
    <article className="card flex h-full flex-col p-5 transition hover:border-accent/50 sm:p-6">
      <div className="flex items-center gap-3.5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-accent2/20 text-accent">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="font-display text-lg font-bold leading-snug text-ink">{group.title}</h3>
      </div>
      {/* Reserve three lines so every card's chips start at the same height */}
      <p className="mt-3 text-sm leading-relaxed text-muted sm:min-h-[4.25rem]">{group.summary}</p>
      <div className="mt-4 border-t border-line/70" aria-hidden="true" />
      {/* Chips centre in the remaining space, so equal-height cards
          never show a large empty band above or below them */}
      <ul
        className="flex flex-1 flex-wrap content-center gap-2.5 pt-4"
        aria-label={`${group.title} technologies`}
      >
        {group.skills.map((skill) => (
          <li
            key={skill.name}
            className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-ink"
          >
            {skill.name}
          </li>
        ))}
      </ul>
    </article>
  );
}
