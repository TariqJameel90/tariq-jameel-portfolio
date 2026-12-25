/** Copy for the /about page. Facts (links, projects, timeline, education)
 *  live in profile.ts / projects.ts / experience.ts — this file holds
 *  only the About page's own wording. */
export const aboutContent = {
  eyebrow: "About Tariq",
  headingStart: "A WordPress Developer Who",
  headingScript: "Keeps Learning",
  intro:
    "I am Tariq Jameel, a WordPress & Web Developer based in Pakistan. I build complete, practical websites for businesses, I work in Local SEO, and I work in DevOps at Inara Technologies.",
  whatIDo: {
    eyebrow: "What I Do Now",
    title: "Complete WordPress Websites,",
    script: "Built to Be Trusted",
    paragraphs: [
      "My main work is building complete WordPress websites for businesses — from the first layout to a live, working site — and helping maintain websites after they launch. I focus on clear pages, honest presentation, and a site that helps customers trust the business behind it.",
      "Two live websites I built myself are below. You can visit both of them right now and see the work directly.",
    ],
  },
  whereIWork: {
    eyebrow: "Where I Work",
    title: "My Journey at",
    script: "Inara Technologies",
    intro:
      "I started at Inara Technologies as a WordPress intern and now work there in DevOps. It is where my web development work and my Linux work come together.",
  },
  learning: {
    eyebrow: "What I Work On",
    title: "Local SEO First,",
    script: "Then Deeper Tech",
    paragraphs: [
      "Local SEO is a core part of my work: keyword research, on-page and technical SEO, Google Search Console, and Google Business Profile — helping local businesses get found on Google through audits and practical optimization work.",
      "Alongside that, I work hands-on with Linux and Docker, a Kubernetes home lab, and networking labs with GNS3 — practical work that keeps my technical skills sharp.",
    ],
  },
  background: {
    eyebrow: "Background",
    title: "Where I",
    script: "Come From",
    paragraphs: [
      "Alongside technology, I have a background in Quran and Islamic education. It shapes how I work: patience, honesty, and taking care with every detail. My professional focus today is web development and the technologies around it.",
    ],
  },
  values: [
    {
      title: "Clear Communication",
      text: "I explain things in simple words, so you always know what is being built and why.",
    },
    {
      title: "Honest About My Level",
      text: "I will tell you plainly what I can do for your project, clearly and honestly, before any work starts.",
    },
    {
      title: "Practical Websites",
      text: "A website should help customers trust your business — clear, professional, and easy to use.",
    },
    {
      title: "Focused Daily Learning",
      text: "I set aside focused time every day to improve — one skill at a time, practised hands-on.",
    },
  ],
} as const;
