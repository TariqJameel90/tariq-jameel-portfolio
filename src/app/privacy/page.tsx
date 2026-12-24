import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";

const description =
  "Privacy policy for Tariq Jameel's portfolio website — no accounts, no analytics or tracking, and contact happens by email.";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy Policy",
  description,
  openGraph: {
    type: "website",
    url: "/privacy",
    title: "Privacy Policy — Tariq Jameel Portfolio",
    description,
    siteName: "Tariq Jameel Portfolio",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy — Tariq Jameel Portfolio",
    description,
  },
};

const sections: { title: string; body: string[] }[] = [
  {
    title: "The Short Version",
    body: [
      "This is a personal portfolio website. It has no user accounts, no sign-ups, and no checkout. I do not sell personal information, and the only details this site ever passes on are the ones you choose to send me through the contact form or by email.",
    ],
  },
  {
    title: "Contacting Me",
    body: [
      "The contact form works in one of two ways. If the email service is connected, the form sends your name, email address, chosen service, and message through Web3Forms (web3forms.com) directly to my inbox — Web3Forms passes the message on by email and its own privacy policy covers that delivery. If the email service is not connected, the form instead opens your own email app with the message ready, and nothing is sent until you press send in your email. Either way, this website itself does not store your message.",
      "If you email me directly, I receive your name, email address, and whatever you write — the same as any email. I use that only to reply to you and, if we work together, to carry out the project. I do not add you to a mailing list.",
    ],
  },
  {
    title: "Analytics and Tracking",
    body: [
      "This website currently uses no analytics, no advertising trackers, and no tracking cookies. If that ever changes, this page will be updated to say so plainly.",
    ],
  },
  {
    title: "Theme Preference",
    body: [
      "If you switch between the light and dark theme, that choice is stored locally in your own browser (localStorage) so the site remembers it on your next visit. It never leaves your device and contains nothing about you.",
    ],
  },
  {
    title: "External Links",
    body: [
      "This site links to external websites — LinkedIn, GitHub, Fiverr, and the live project websites (ilmspringquran.com and raxhatechnologies.com). Those sites have their own privacy policies, and what happens there is covered by their policies, not this one.",
    ],
  },
  {
    title: "Questions",
    body: [
      `If you have any question about privacy on this website, email me at ${profile.email} and I will reply personally.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy Policy" title="Your Privacy," script="Kept Simple">
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted">
          No accounts, no tracking, no surprises — here is exactly how this website handles
          information.
        </p>
        <p className="mt-4 text-sm font-semibold uppercase tracking-[0.14em] text-muted">
          Last updated: December 2026
        </p>
      </PageHero>

      <section className="bg-surface/50 py-16 sm:py-20">
        <div className="container-site">
          <Reveal className="mx-auto max-w-3xl">
            <article className="card p-6 sm:p-10">
              {sections.map((section, index) => (
                <div key={section.title} className={index > 0 ? "mt-10" : ""}>
                  <h2 className="font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
                    {section.title}
                  </h2>
                  {section.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)} className="mt-3 leading-relaxed text-muted">
                      {paragraph.includes(profile.email) ? (
                        <>
                          {paragraph.split(profile.email)[0]}
                          <a
                            href={`mailto:${profile.email}`}
                            className="font-semibold text-accent underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink"
                          >
                            {profile.email}
                          </a>
                          {paragraph.split(profile.email)[1]}
                        </>
                      ) : (
                        paragraph
                      )}
                    </p>
                  ))}
                </div>
              ))}
            </article>
          </Reveal>
        </div>
      </section>
    </>
  );
}
