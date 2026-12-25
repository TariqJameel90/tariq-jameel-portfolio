export const profile = {
  name: "Tariq Jameel",
  initials: "TJ",
  title:
    "WordPress & Web Developer | Local SEO Specialist | Linux & DevOps",
  location: "Pakistan",
  email: "tariq900662@gmail.com",
  /* URL-encoded: the raw filename has spaces/commas, which breaks the
     local Next.js image optimizer (400). Encoded form works locally and on Vercel. */
  portrait: "/images/ChatGPT%20Image%20Jul%2030%2C%202026%2C%2011_46_44%20AM.png",
  portraitAlt: "Portrait of Tariq Jameel",
  heroHeading: "Building Digital Experiences Through Technology & Innovation.",
  heroText:
    "I am Tariq Jameel, a WordPress and Web Developer working with Local SEO, Linux, DevOps, and modern software technologies.",
  intro: [
    "I am a web developer building modern websites, improving online visibility, and working with Linux-based infrastructure and DevOps technologies.",
    "My experience includes WordPress development, Elementor, WooCommerce, website configuration, Linux administration, Docker, Kubernetes labs, and networking fundamentals. I work in Local SEO — audits, keyword research, and Google Business Profile — helping businesses improve their online presence.",
    "I believe in continuous learning, practical implementation, and building useful digital solutions.",
  ],
  education: {
    institution: "Jamia Ashrafia Lahore",
    period: "2023 – 2026",
    note: "Islamic education background, alongside a growing career in web development and technology.",
  },
  links: {
    github: "https://github.com/TariqJameel90",
    linkedin: "https://www.linkedin.com/in/tariqjameel7015/",
    fiverr: "https://www.fiverr.com/sellers/daliytaq/",
  },
  currentRole: "DevOps at Inara Technologies",
  currentFocus: "Local SEO",
  heroTags: ["WordPress", "Elementor", "Local SEO", "Linux", "Docker", "DevOps"],
} as const;

export const navItems = [
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
] as const;
