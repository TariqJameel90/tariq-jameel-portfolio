/** Learning Journey page content — stages and goals, honestly framed. */

export const currentFocus = {
  title: "Local SEO",
  status: "A core part of my work",
  description:
    "I work in Local SEO: how local businesses get found on Google, and how a website supports that — through audits, keyword research, on-page optimization, and Google Business Profile work.",
  practising: [
    "Keyword research for local businesses",
    "On-page SEO basics — titles, headings, and clear service pages",
    "Technical SEO basics — site structure and indexation",
    "Google Search Console — reading real search data",
    "Google Business Profile — categories, services, and completeness",
    "Rank Math — setup and on-page checks in WordPress",
  ],
} as const;

export interface JourneyStage {
  period: string;
  title: string;
  description: string;
}

export const journeyStages: JourneyStage[] = [
  {
    period: "2023 – 2026",
    title: "Islamic Education Background",
    description:
      "I studied at Jamia Ashrafia Lahore. That background shaped how I work — patience, honesty, and care — alongside a growing career in web development and technology.",
  },
  {
    period: "February 2026",
    title: "WordPress Internship at Inara Technologies",
    description:
      "I started professionally as a WordPress / Web Development Intern, building complete websites with Elementor — page layout, content, and mobile-friendly design.",
  },
  {
    period: "2026",
    title: "Two Live Websites, Built by Me",
    description:
      "I built Ilm Spring Online Quran Academy and RAXHA Technologies end to end on WordPress. Both are live today, and they are the proof behind my WordPress work.",
  },
  {
    period: "May 2026 – Present",
    title: "DevOps at Inara Technologies",
    description:
      "My role grew into DevOps work: Linux, Docker, Kubernetes, and networking fundamentals, through hands-on labs and guided work.",
  },
  {
    period: "Now",
    title: "Local SEO Work",
    description:
      "Local SEO is a core part of my work, alongside Linux and DevOps. One focus at a time, building step by step.",
  },
];

export const nextGoals: { title: string; description: string }[] = [
  {
    title: "Grow My Local SEO Work",
    description:
      "Keep growing my Local SEO work through real audits and client projects, project by project.",
  },
  {
    title: "Stronger Linux, Docker & Kubernetes",
    description:
      "Keep building in my home labs until the fundamentals feel natural, not memorised.",
  },
  {
    title: "Grow My WordPress Freelancing",
    description:
      "Win my first freelance clients with clear, honest websites for small businesses, and earn their trust project by project.",
  },
];

export const howILearn: { title: string; description: string }[] = [
  {
    title: "Building Real Sites",
    description: "Complete websites teach more than tutorials. Every live site is a lesson that stays.",
  },
  {
    title: "Hands-On Home Labs",
    description:
      "A Kubernetes cluster, Docker practice, and a GNS3 network lab — built by hand, broken, and fixed.",
  },
  {
    title: "Focused Daily Practice",
    description:
      "A set time every day for one topic, instead of jumping between everything at once.",
  },
  {
    title: "Clear About My Work",
    description:
      "I am clear about the work I do and what each project needs, so everything stays visible and honest.",
  },
];
