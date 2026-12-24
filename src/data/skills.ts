export interface Skill {
  name: string;
}

export interface SkillGroup {
  title: string;
  summary: string;
  icon: "code" | "search" | "terminal" | "network" | "braces" | "sparkles";
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "WordPress & Web",
    summary: "The core of my work: complete business websites, built and launched.",
    icon: "code",
    skills: [
      { name: "WordPress" },
      { name: "Elementor" },
      { name: "WooCommerce" },
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
    ],
  },
  {
    title: "Local SEO (In Training)",
    summary:
      "My current primary learning focus — training through audits and practical exercises, not yet offered as an expert service.",
    icon: "search",
    skills: [
      { name: "Keyword Research" },
      { name: "On-Page SEO" },
      { name: "Technical SEO Basics" },
      { name: "Google Search Console" },
      { name: "Google Business Profile" },
      { name: "Rank Math" },
    ],
  },
  {
    title: "Linux & DevOps",
    summary: "Hands-on labs and trainee work with Linux systems and containers.",
    icon: "terminal",
    skills: [
      { name: "Linux Mint / Ubuntu" },
      { name: "Bash" },
      { name: "Docker" },
      { name: "Docker Compose" },
      { name: "Nginx" },
      { name: "Kubernetes" },
      { name: "containerd" },
    ],
  },
  {
    title: "Networking",
    summary: "Networking fundamentals practised in virtual lab environments.",
    icon: "network",
    skills: [
      { name: "TCP/IP" },
      { name: "IP Addressing & Subnetting" },
      { name: "GNS3" },
      { name: "Cisco Packet Tracer" },
      { name: "Proxmox" },
      { name: "FortiGate" },
    ],
  },
  {
    title: "Programming & Tools",
    summary: "Building foundations beyond WordPress, one project at a time.",
    icon: "braces",
    skills: [
      { name: "Git & GitHub" },
      { name: "Python" },
      { name: "Dart" },
      { name: "Flutter" },
    ],
  },
  {
    title: "AI Tools",
    summary: "AI-assisted development as part of my everyday workflow.",
    icon: "sparkles",
    skills: [
      { name: "ChatGPT" },
      { name: "Claude" },
      { name: "Gemini" },
      { name: "Codex" },
      { name: "Google AI Studio" },
    ],
  },
];
