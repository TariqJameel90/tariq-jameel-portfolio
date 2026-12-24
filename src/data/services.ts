export interface Service {
  title: string;
  status: "Available now" | "In training" | "Basic assistance";
  description: string;
  /** Short checklist shown on the homepage card. */
  items: string[];
  /** Fuller explanation shown on the Services page. */
  longDescription: string;
  /** Detailed checklist shown on the Services page. */
  includes: string[];
  whoItsFor: string;
  /** Optional live proof links shown on the Services page. */
  proofLinks?: { label: string; href: string }[];
  icon: "layout" | "wrench" | "mapPin" | "server";
}

export const services: Service[] = [
  {
    title: "WordPress Website Development",
    status: "Available now",
    description:
      "Complete, professional WordPress websites for businesses — designed, built, and launched end to end.",
    items: [
      "Business websites",
      "Landing pages",
      "Elementor development",
      "WooCommerce setup",
      "Website customization",
    ],
    longDescription:
      "A complete website for your business, built on WordPress from the first layout to a live, working site. I focus on clear pages, honest presentation, and a site that helps customers trust your business — the same way I built the two live websites below.",
    includes: [
      "Page layout and structure planned around your business",
      "Pages built with Elementor, easy for you to update later",
      "Mobile-friendly design that works on phones and computers",
      "Contact form and map basics so customers can reach you",
      "Basic on-page SEO setup — page titles and descriptions set up properly",
      "Launch help, so your website goes live correctly",
    ],
    whoItsFor:
      "Small businesses, academies, and service companies that need a clear, professional website.",
    proofLinks: [
      { label: "Ilm Spring Online Quran Academy", href: "https://ilmspringquran.com" },
      { label: "RAXHA Technologies", href: "https://raxhatechnologies.com" },
    ],
    icon: "layout",
  },
  {
    title: "Website Maintenance & Updates",
    status: "Available now",
    description:
      "Keeping an existing WordPress site updated, configured, and running smoothly.",
    items: [
      "WordPress updates",
      "Plugin configuration",
      "Basic troubleshooting",
      "Website backups",
      "Basic performance optimization",
    ],
    longDescription:
      "Already have a WordPress website but no time to look after it? I can keep it updated and tidy — content changes, software updates, and small fixes — so you can focus on your business instead of your website settings.",
    includes: [
      "Content updates — text, images, and new pages",
      "WordPress, theme, and plugin updates",
      "Backup checks, so a copy of your site exists",
      "Small fixes and basic troubleshooting",
      "Basic speed and housekeeping checks",
    ],
    whoItsFor:
      "Website owners with an existing WordPress site who would rather not manage it themselves.",
    icon: "wrench",
  },
  {
    title: "Local SEO",
    status: "In training",
    description:
      "I am currently training in Local SEO. I can help with audits and on-page basics while I build deeper expertise — honestly labelled.",
    items: [
      "Local SEO audits",
      "Keyword research",
      "On-page optimization",
      "Google Business Profile audits",
      "Local SEO strategy basics",
    ],
    longDescription:
      "Local SEO is my current primary learning focus, and I am honest about that: I am in training, not an expert yet. While I build deeper expertise, I can help with audits and the basics — and I will always tell you clearly what I can and cannot do at my current level.",
    includes: [
      "Basic local SEO audits — a clear look at where your site stands",
      "Keyword research basics for your local services",
      "On-page basics — titles, headings, and page content",
      "Technical basics checks",
      "Google Search Console setup and basic checks",
      "Google Business Profile basics",
    ],
    whoItsFor:
      "Local businesses that want an honest starting point for being found on Google, from someone actively training in Local SEO.",
    icon: "mapPin",
  },
  {
    title: "Basic Linux & Docker Assistance",
    status: "Basic assistance",
    description:
      "Practical, basic-level help getting Linux and Docker environments set up and running. Not enterprise DevOps consulting.",
    items: [
      "Linux environment setup",
      "Docker installation",
      "Docker Compose configuration",
      "Basic container troubleshooting",
    ],
    longDescription:
      "As a DevOps Trainee, I practise Linux and Docker every week in my own labs. I can offer basic, practice-level help with setup and learning support — clearly scoped as basic assistance, not enterprise DevOps consulting.",
    includes: [
      "Basic Linux setup and everyday commands",
      "Docker installation and first containers",
      "Docker Compose basics for simple multi-container setups",
      "Basic container troubleshooting",
      "Learning support if you are studying Linux or Docker yourself",
    ],
    whoItsFor:
      "Students, beginners, and small setups that need basic Linux or Docker help — not large production infrastructure.",
    icon: "server",
  },
];

export const processSteps = [
  {
    title: "Tell me about your business",
    description:
      "Email me what your business does and what you need from a website. Plain words are fine — no technical knowledge needed.",
  },
  {
    title: "We agree the scope and quote",
    description:
      "We agree exactly what will be built and the quote for it before any work starts, so there are no surprises later.",
  },
  {
    title: "I build and share progress",
    description:
      "I build your website step by step and share progress with you, so you can see it taking shape and ask for changes.",
  },
  {
    title: "Launch and handover",
    description:
      "Your website goes live, and I hand it over with a clear explanation of how to update your pages and content.",
  },
] as const;

export const notOfferedYet = [
  "Enterprise DevOps consulting — my Linux and Docker help is basic-level only.",
  "Promised Google rankings — no honest person can promise a specific position on Google.",
  "Complex custom web applications — I build WordPress websites, and I will say so clearly if your project needs something else.",
] as const;
