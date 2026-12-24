/** Learning Journey page content — stages and goals, honestly framed. */

export const currentFocus = {
  title: "Local SEO",
  status: "In training — my current primary focus",
  description:
    "Right now I am training in Local SEO: how local businesses get found on Google, and how a website supports that. I practise through audits and hands-on exercises, and I label it honestly as training until I can offer it with real confidence.",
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
    title: "DevOps Trainee at Inara Technologies",
    description:
      "My role grew into DevOps training: Linux, Docker, Kubernetes, and networking fundamentals, learned through hands-on labs and guided work.",
  },
  {
    period: "Now",
    title: "Training in Local SEO",
    description:
      "My current primary focus is Local SEO, while I keep deepening Linux and DevOps. One focus at a time, with honest labels on everything.",
  },
];

export const nextGoals: { title: string; description: string }[] = [
  {
    title: "Offer Local SEO with Confidence",
    description:
      "Finish my Local SEO training through real practice, then offer it as a proper service — only when I can do it well.",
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
    title: "Honest Skill Labels",
    description:
      "Every skill on this site carries its real level, so my learning stays visible and honest.",
  },
];
