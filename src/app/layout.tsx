import type { Metadata } from "next";
import { Caveat, Inter, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const script = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-script",
  display: "swap",
});

const description =
  "Tariq Jameel is a WordPress & Web Developer in Pakistan, training in Local SEO and working as a DevOps Trainee. He builds complete business websites and keeps learning Linux, Docker, and modern web technologies.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: {
    default: "Tariq Jameel — WordPress & Web Developer | Local SEO in Training",
    template: "%s | Tariq Jameel",
  },
  description,
  keywords: [
    "Tariq Jameel",
    "WordPress Developer",
    "Web Developer Pakistan",
    "Local SEO Specialist",
    "WordPress Developer Pakistan",
    "Linux and DevOps Enthusiast",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    type: "website",
    url: "/",
    title: "Tariq Jameel — WordPress & Web Developer",
    description,
    siteName: "Tariq Jameel Portfolio",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tariq Jameel — WordPress & Web Developer",
    description,
  },
  robots: { index: true, follow: true },
};

const themeScript = `(function(){try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=(t==="light"||t==="dark")?t:"light";}catch(e){document.documentElement.dataset.theme="light";}})();`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: profile.name,
      url: siteUrl,
      jobTitle: "WordPress & Web Developer",
      email: profile.email,
      address: { "@type": "PostalAddress", addressCountry: "PK" },
      worksFor: { "@type": "Organization", name: "Inara Technologies" },
      alumniOf: { "@type": "EducationalOrganization", name: profile.education.institution },
      sameAs: [profile.links.github, profile.links.linkedin, profile.links.fiverr],
      knowsAbout: ["WordPress", "Elementor", "Local SEO", "Linux", "Docker", "DevOps"],
    },
    {
      "@type": "WebSite",
      name: "Tariq Jameel Portfolio",
      url: siteUrl,
      author: { "@type": "Person", name: profile.name },
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={`${inter.variable} ${jakarta.variable} ${script.variable} bg-bg font-sans text-ink`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:font-bold focus:text-onaccent"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
