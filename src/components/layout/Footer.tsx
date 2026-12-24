import { MapPin } from "lucide-react";
import { navItems, profile } from "@/data/profile";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line/60 bg-surface/60">
      <div className="container-site py-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="leading-none">
              <span className="block font-script text-[2.1rem] font-semibold leading-[0.9] text-gold">
                {profile.name}
              </span>
              <span className="mt-1.5 block text-[10px] font-bold uppercase tracking-[0.24em] text-ink">
                WordPress Websites &amp; Local SEO
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{profile.title}</p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-muted">
              <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
              {profile.location}
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {[
                ...navItems,
                { label: "Experience", href: "/experience" },
                { label: "Learning Journey", href: "/learning-journey" },
                { label: "Privacy", href: "/privacy" },
              ].map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm font-semibold text-muted transition hover:text-accent">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-5 md:flex md:justify-end">
              <SocialLinks />
            </div>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line/60 pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <a href={`mailto:${profile.email}`} className="font-semibold transition hover:text-accent">
            {profile.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
