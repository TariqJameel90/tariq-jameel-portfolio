export type Proficiency =
  | "Practical Experience"
  | "Basic Knowledge"
  | "Learning"
  | "Exploring";

export interface Skill {
  name: string;
  level: Proficiency;
}

export interface SkillGroup {
  title: string;
  summary: string;
  icon: "code" | "search" | "terminal" | "network" | "braces" | "sparkles";
  skills: Skill[];
}

/** What each honest proficiency label means — shown as a legend on /skills. */
export const proficiencyLegend: { level: Proficiency; meaning: string }[] = [
  {
    level: "Practical Experience",
    meaning: "I have used this in real, completed work.",
  },
  {
    level: "Basic Knowledge",
    meaning: "I understand the fundamentals and can do simple tasks.",
  },
  {
    level: "Learning",
    meaning: "I am actively training in this right now.",
  },
  {
    level: "Exploring",
    meaning: "I have started looking into this and am building familiarity.",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "WordPress & Web",
    summary: "The core of my work: complete business websites, built and launched.",
    icon: "code",
    skills: [
      { name: "WordPress", level: "Practical Experience" },
      { name: "Elementor", level: "Practical Experience" },
      { name: "WooCommerce", level: "Basic Knowledge" },
      { name: "HTML", level: "Basic Knowledge" },
      { name: "CSS", level: "Basic Knowledge" },
      { name: "JavaScript", level: "Basic Knowledge" },
    ],
  },
  {
    title: "Local SEO (In Training)",
    summary:
      "My current primary learning focus — training through audits and practical exercises, not yet offered as an expert service.",
    icon: "search",
    skills: [
      { name: "Keyword Research", level: "Learning" },
      { name: "On-Page SEO", level: "Learning" },
      { name: "Technical SEO Basics", level: "Learning" },
      { name: "Google Search Console", level: "Learning" },
      { name: "Google Business Profile", level: "Learning" },
      { name: "Rank Math", level: "Learning" },
    ],
  },
  {
    title: "Linux & DevOps",
    summary: "Hands-on labs and trainee work with Linux systems and containers.",
    icon: "terminal",
    skills: [
      { name: "Linux Mint / Ubuntu", level: "Practical Experience" },
      { name: "Bash", level: "Basic Knowledge" },
      { name: "Docker", level: "Basic Knowledge" },
      { name: "Docker Compose", level: "Basic Knowledge" },
      { name: "Nginx", level: "Basic Knowledge" },
      { name: "Kubernetes", level: "Learning" },
      { name: "containerd", level: "Learning" },
    ],
  },
  {
    title: "Networking",
    summary: "Networking fundamentals practised in virtual lab environments.",
    icon: "network",
    skills: [
      { name: "TCP/IP", level: "Basic Knowledge" },
      { name: "IP Addressing & Subnetting", level: "Basic Knowledge" },
      { name: "GNS3", level: "Learning" },
      { name: "Cisco Packet Tracer", level: "Basic Knowledge" },
      { name: "Proxmox", level: "Exploring" },
      { name: "FortiGate", level: "Exploring" },
    ],
  },
  {
    title: "Programming & Tools",
    summary: "Building foundations beyond WordPress, one project at a time.",
    icon: "braces",
    skills: [
      { name: "Git & GitHub", level: "Practical Experience" },
      { name: "Python", level: "Basic Knowledge" },
      { name: "Dart", level: "Exploring" },
      { name: "Flutter", level: "Exploring" },
    ],
  },
  {
    title: "AI Tools",
    summary: "AI-assisted development as part of my everyday workflow.",
    icon: "sparkles",
    skills: [
      { name: "ChatGPT", level: "Practical Experience" },
      { name: "Claude", level: "Practical Experience" },
      { name: "Gemini", level: "Basic Knowledge" },
      { name: "Codex", level: "Basic Knowledge" },
      { name: "Google AI Studio", level: "Exploring" },
    ],
  },
];
