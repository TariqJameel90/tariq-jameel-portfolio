export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  current?: boolean;
  description: string;
  /** Focus areas — careful wording, no invented duties or achievements. */
  focusAreas?: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: "DevOps Trainee",
    company: "Inara Technologies",
    period: "May 2026 – Present",
    current: true,
    description:
      "Training and working with Linux-based infrastructure, Docker, Kubernetes labs, and networking fundamentals.",
    focusAreas: [
      "Linux administration fundamentals (Ubuntu / Linux Mint)",
      "Docker and Docker Compose practice on Linux",
      "Kubernetes home lab — kubeadm, containerd, Calico, Nginx",
      "Networking fundamentals — TCP/IP, addressing, and GNS3 labs",
    ],
  },
  {
    role: "WordPress / Web Development Intern",
    company: "Inara Technologies",
    period: "February 2026",
    description:
      "Started my professional journey building and customizing WordPress websites, including Elementor development and website configuration.",
    focusAreas: [
      "Building complete WordPress websites with Elementor",
      "Page layout and content structure for business websites",
      "Mobile-friendly, responsive design",
      "Website configuration and basic on-page SEO setup",
    ],
  },
];
