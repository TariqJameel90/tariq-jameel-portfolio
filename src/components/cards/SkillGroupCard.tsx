import { Braces, Code2, Network, Search, Sparkles, TerminalSquare } from "lucide-react";
import type { Proficiency, SkillGroup } from "@/data/skills";

const icons: Record<SkillGroup["icon"], typeof Code2> = {
  code: Code2,
  search: Search,
  terminal: TerminalSquare,
  network: Network,
  braces: Braces,
  sparkles: Sparkles,
};

export const levelStyles: Record<Proficiency, string> = {
  "Practical Experience":
    "border-emerald-600/30 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/30 dark:text-emerald-300",
  "Basic Knowledge": "border-accent/40 bg-accent/10 text-accent",
  Learning: "border-gold/50 bg-gold/15 text-accent2 dark:text-gold",
  Exploring: "border-line bg-surface text-muted",
};

export function LevelBadge({ level }: { level: Proficiency }) {
  return (
    <span
      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${levelStyles[level]}`}
    >
      {level}
    </span>
  );
}

export function SkillGroupCard({ group }: { group: SkillGroup }) {
  const Icon = icons[group.icon];
  return (
    <article className="card h-full p-6 transition hover:border-accent/50">
      <div className="flex items-center gap-3.5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-accent2/20 text-accent">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="font-display text-lg font-bold leading-snug text-ink">{group.title}</h3>
      </div>
      <p className="mt-3.5 text-sm leading-relaxed text-muted">{group.summary}</p>
      <ul className="mt-5 space-y-2.5">
        {group.skills.map((skill) => (
          <li key={skill.name} className="flex items-center justify-between gap-3">
            <span className="text-sm font-semibold text-ink">{skill.name}</span>
            <LevelBadge level={skill.level} />
          </li>
        ))}
      </ul>
    </article>
  );
}
