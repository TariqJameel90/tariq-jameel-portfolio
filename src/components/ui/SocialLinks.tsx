import { Briefcase, Github, Linkedin } from "lucide-react";
import { profile } from "@/data/profile";

const socials = [
  { label: "GitHub", href: profile.links.github, Icon: Github },
  { label: "LinkedIn", href: profile.links.linkedin, Icon: Linkedin },
  { label: "Fiverr", href: profile.links.fiverr, Icon: Briefcase },
];

export function SocialLinks({ withLabels = false }: { withLabels?: boolean }) {
  return (
    <ul className="flex flex-wrap items-center gap-3" aria-label="Social profiles">
      {socials.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${profile.name} on ${label}`}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-3.5 py-2 text-sm font-semibold text-muted transition hover:border-accent/60 hover:text-accent"
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            {withLabels ? <span>{label}</span> : null}
          </a>
        </li>
      ))}
    </ul>
  );
}
