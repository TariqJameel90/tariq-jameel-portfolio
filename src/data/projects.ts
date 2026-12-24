export interface Project {
  title: string;
  category: string;
  status: "Completed" | "Learning Project";
  description: string;
  role: string;
  technologies: string[];
  liveUrl?: string;
  domain?: string;
  /** What the site includes / what was built — shown on the Projects page. */
  highlights?: string[];
  /** What he is practising — shown for learning projects on the Projects page. */
  learningFocus?: string;
}

export const featuredProjects: Project[] = [
  {
    title: "Ilm Spring Online Quran Academy",
    category: "Education Website",
    status: "Completed",
    description:
      "An online Quran education website offering Quran learning services for kids and adults, with course pages and a clear path for new students to get started.",
    role: "I built the complete website myself.",
    technologies: ["WordPress", "Elementor", "SEO Plugins"],
    liveUrl: "https://ilmspringquran.com",
    domain: "ilmspringquran.com",
    highlights: [
      "Complete academy website, built end to end on WordPress with Elementor",
      "Course pages presenting Quran learning services for kids and adults",
      "Clear path for new students to get started",
      "Basic SEO plugin setup for page titles and descriptions",
    ],
  },
  {
    title: "RAXHA Technologies",
    category: "Technology Company Website",
    status: "Completed",
    description:
      "A CCTV and security services website presenting surveillance, access control, and installation services with packages and quote requests.",
    role: "I built the complete website myself on WordPress.",
    technologies: ["WordPress", "Custom Theme", "Responsive Design"],
    liveUrl: "https://raxhatechnologies.com",
    domain: "raxhatechnologies.com",
    highlights: [
      "Complete company website, built end to end on WordPress",
      "Service pages for CCTV, surveillance, and access control",
      "Packages presented clearly, with a way to request a quote",
      "Responsive design for phones and computers",
    ],
  },
];

export const learningProjects: Project[] = [
  {
    title: "Kubernetes Home Lab",
    category: "DevOps & Infrastructure",
    status: "Learning Project",
    description:
      "A hands-on Kubernetes lab with one control-plane node and two worker nodes, networking setup, and an Nginx deployment.",
    role: "Personal lab for practical Kubernetes learning.",
    technologies: ["Linux", "Kubernetes", "kubeadm", "containerd", "Calico", "Nginx"],
    learningFocus:
      "Setting up a real cluster by hand — kubeadm, containerd, Calico networking — and deploying Nginx on it.",
  },
  {
    title: "Docker Practice",
    category: "DevOps",
    status: "Learning Project",
    description:
      "Practical containerization exercises and Docker Compose configuration on Linux.",
    role: "Personal practice projects.",
    technologies: ["Docker", "Docker Compose", "Linux"],
    learningFocus:
      "Containerizing simple applications and running multi-container setups with Docker Compose on Linux.",
  },
  {
    title: "GNS3 Networking Lab",
    category: "Networking",
    status: "Learning Project",
    description:
      "A virtual networking environment used to explore network topologies and infrastructure fundamentals.",
    role: "Personal lab for networking practice.",
    technologies: ["GNS3", "Ubuntu", "Networking Fundamentals"],
    learningFocus:
      "Building virtual network topologies in GNS3 to practise TCP/IP, addressing, and infrastructure fundamentals.",
  },
  {
    title: "Local SEO Learning Projects",
    category: "SEO",
    status: "Learning Project",
    description:
      "Practical Local SEO learning: business audits, keyword research, and optimization exercises.",
    role: "Ongoing training and practice.",
    technologies: ["Google Search Console", "Google Business Profile", "Keyword Research"],
    learningFocus:
      "Audits, keyword research, and on-page optimization exercises — my current primary training focus.",
  },
];
