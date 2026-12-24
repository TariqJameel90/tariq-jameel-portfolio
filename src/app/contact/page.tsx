import type { Metadata } from "next";
import { Briefcase, Check, Github, Linkedin, Mail, MapPin, Search } from "lucide-react";
import { profile } from "@/data/profile";
import { ContactForm } from "@/components/ui/ContactForm";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";

const description =
  "Contact Tariq Jameel about a WordPress website for your business. Email tariq900662@gmail.com — clear work, honest feedback, no obligation. Based in Pakistan.";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description,
  openGraph: {
    type: "website",
    url: "/contact",
    title: "Contact Tariq Jameel — WordPress Websites",
    description,
    siteName: "Tariq Jameel Portfolio",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Tariq Jameel — WordPress Websites",
    description,
  },
};

const contactLinks = [
  { label: "LinkedIn", href: profile.links.linkedin, Icon: Linkedin },
  { label: "GitHub", href: profile.links.github, Icon: Github },
  { label: "Fiverr", href: profile.links.fiverr, Icon: Briefcase },
];

const honestyNotes = [
  "No listed prices — every project is quoted for its own scope, after we talk.",
  "I reply personally. I will not promise a response time I cannot keep.",
  "Local SEO is my current training focus, and I will tell you plainly what I can and cannot do yet.",
];

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let&rsquo;s Talk About" script="Your Website">
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted">
          Tell me about your business and the website you have in mind. You will get an honest
          reply about whether I can help — clear work, honest feedback, no obligation.
        </p>
      </PageHero>

      <section className="bg-surface/50 py-12 sm:py-16">
        <div className="container-site grid gap-8 lg:auto-rows-fr lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          {/* Contact details */}
          <Reveal className="h-full">
            <article className="card flex h-full flex-col p-6 sm:p-8">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink">
                Contact{" "}
                <span className="font-script text-[1.3em] font-semibold leading-[0.95] tracking-normal text-gold">
                  Details
                </span>
              </h2>

              <ul className="mt-6 flex flex-1 flex-col justify-evenly gap-5">
                <li>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Email</p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-1.5 inline-flex items-center gap-2 font-semibold text-accent underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    {profile.email}
                  </a>
                </li>
                <li>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
                    Location
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-2 font-semibold text-ink">
                    <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                    {profile.location}
                  </p>
                </li>
                <li>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
                    Availability
                  </p>
                  <p className="mt-1.5 font-semibold text-ink">
                    Available for WordPress website projects
                  </p>
                  <p className="mt-1 inline-flex items-start gap-1.5 text-sm leading-relaxed text-muted">
                    <Search className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>
                      Currently training in Local SEO — happy to help with audits and basics.
                    </span>
                  </p>
                </li>
              </ul>

              <h3 className="mt-8 font-display text-sm font-bold uppercase tracking-[0.14em] text-ink">
                Find Me Online
              </h3>
              <ul className="mb-8 mt-3 flex flex-wrap gap-3" aria-label="Social profiles">
                {contactLinks.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${profile.name} on ${label}`}
                      className="inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-3.5 py-2 text-sm font-semibold text-muted transition hover:border-accent/60 hover:text-accent"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-auto border-t border-line/60 pt-6">
                <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-ink">
                  Before You Write
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {honestyNotes.map((note) => (
                    <li key={note} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.08} className="h-full">
            <article className="card h-full p-6 sm:p-8">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink">
                Send a{" "}
                <span className="font-script text-[1.3em] font-semibold leading-[0.95] tracking-normal text-gold">
                  Message
                </span>
              </h2>
              <p className="mt-3 leading-relaxed text-muted">
                {process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim()
                  ? "Fill this in and your message goes directly to my inbox. Prefer "
                  : "Fill this in and it will open your own email app with everything ready. Prefer "}
                email directly? Write to{" "}
                <a
                  href={`mailto:${profile.email}`}
                  className="font-semibold text-accent underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink"
                >
                  {profile.email}
                </a>
                .
              </p>
              <div className="mt-7">
                <ContactForm />
              </div>
            </article>
          </Reveal>
        </div>
      </section>
    </>
  );
}
