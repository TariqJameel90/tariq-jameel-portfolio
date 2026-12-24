import { ArrowRight, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function ContactCta() {
  return (
    <section id="contact" className="scroll-mt-24 pb-24 pt-4 sm:pb-28">
      <div className="container-site">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-accent/25 bg-gradient-to-br from-surface via-card to-surface px-6 py-14 text-center sm:px-12 sm:py-16">
            <div className="hero-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
            <div className="relative mx-auto max-w-2xl">
              <span className="eyebrow">Contact</span>
              <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
                Have a Project in Mind?{" "}
                <span className="block font-script text-[1.3em] font-semibold leading-[0.95] tracking-normal text-gold">Let&apos;s Build Something Useful.</span>
              </h2>
              <p className="mt-4 leading-relaxed text-muted">
                Need a WordPress website, help maintaining an existing site, or want to talk about
                Local SEO? Send me an email and tell me about your project — I will reply with
                honest advice and a quote.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                <a
                  href={`mailto:${profile.email}?subject=${encodeURIComponent("Project enquiry")}`}
                  className="btn-primary"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email Me
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={profile.links.fiverr}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  Hire me on Fiverr
                </a>
              </div>

              <p className="mt-6 text-sm text-muted">
                Prefer email?{" "}
                <a href={`mailto:${profile.email}`} className="font-bold text-accent hover:underline">
                  {profile.email}
                </a>
              </p>

              <div className="mt-8 flex justify-center">
                <SocialLinks withLabels />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
