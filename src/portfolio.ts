import { resumeData } from "./data";
import type { Project } from "./types";

export const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Research", "research"],
  ["Manuscripts", "manuscripts"],
  ["Skills", "skills"],
  ["Education", "education"],
  ["Hackathons & Competitions", "competitions"],
  ["Writing", "writing"],
  ["Contact", "contact"],
] as const;
export const projectFilters = [
  ["all", "All Work"],
  ["professional", "Professional · Web Development"],
  ["independent", "Independent & Applied AI"],
] as const satisfies readonly (readonly [
  "all" | Project["category"],
  string,
])[];

export const skillGroups: [string, string[]][] = [
  ["Frontend", resumeData.skills.frontend],
  ["Backend", resumeData.skills.backend],
  ["Databases", resumeData.skills.databases],
  ["AI & Automation", resumeData.skills.ai_ml],
  ["Medical AI", resumeData.skills.medical_ai],
  ["Deep Learning", resumeData.skills.deep_learning],
  ["Research", resumeData.skills.research],
  ["Libraries", resumeData.skills.libraries],
  ["Programming", resumeData.skills.programming],
  ["Tools & Delivery", resumeData.skills.tools],
];

const independent = resumeData.projects.independent.map((project) => ({
  ...project,
  category: "independent" as const,
}));
const professional = resumeData.projects.professional.map((project) => ({
  ...project,
  category: "professional" as const,
}));
export const primaryProjects: Project[] = [
  ...independent.filter((p) => p.featured),
  ...professional,
  ...independent.filter((p) => !p.featured),
];

export const copy = {
  hero: {
    intro:
      "I build production web applications and MCP-powered AI agent skills, and research medical image understanding through computer vision and vision-language models.",
    practiceLabel: "Two connected practices",
    practiceTitle: "Shipping useful systems. Asking better research questions.",
    practiceDescription:
      "Full-stack delivery and medical AI research meet in a practice grounded in careful evaluation, usable interfaces, and reliable integrations.",
    availability:
      "Open to full-stack, backend, AI-integration roles and relevant research collaborations",
    stack: [
      "Next.js",
      "React",
      "Node.js",
      "AI/LLM Integrations",
      "MCP",
      "Computer Vision",
      "Medical VLMs",
    ],
    projects: "Explore Projects",
    research: "Explore Research",
    contact: "Contact Me",
  },
  highlights: {
    items: [
      ["Development", "Production web applications"],
      ["Research", "Medical AI & vision-language models"],
      ["Based in", resumeData.location],
    ],
  },
  about: {
    heading: {
      eyebrow: "About",
      title: "A builder with a research lens",
    },
    paragraphs: [
      "I have hands-on experience delivering production web applications using Next.js, React, Node.js, REST APIs, and SQL databases, including government-client systems developed end-to-end. My development work includes JWT authentication, responsive interfaces, database-backed application design, and LLM-powered products using Gemini and Groq.",
      "I am comfortable with Git-based workflows, code reviews, and Agile delivery. My research focuses on Medical Artificial Intelligence, Computer Vision, Medical Vision-Language Models, Multimodal Learning, and Zero-Shot Medical Image Classification. I explore how visual representations and medical textual knowledge can support adaptive and reliable medical image understanding.",
    ],
  },
  experience: {
    heading: {
      eyebrow: "Experience",
      title: "Professional Experience",
      copy: "Software development and design for corporate websites, government-client platforms, and branded digital experiences.",
    },
  },
  projects: {
    heading: {
      eyebrow: "Development & Applied AI",
      title: "Projects with a clear path from idea to delivery",
      copy: "Public work is linked where verified. Government-client work is described without exposing restricted source code or private material.",
    },
  },
  research: {
    heading: {
      eyebrow: "Research Profile",
      title: "Medical image understanding, with multimodal context",
      copy: "My research examines multimodal approaches to medical image understanding, particularly the interaction between visual representations and medical textual knowledge. My experience includes medical image classification under severe class imbalance, CNN- and transformer-based vision models, comparative evaluation, and multimodal AI systems.",
    },
    interests: [
      "Medical Artificial Intelligence",
      "Computer Vision",
      "Medical Vision-Language Models",
      "Multimodal Learning",
      "Vision-Language Learning",
      "Zero-Shot Learning",
      "Medical Image Analysis",
      "Deep Learning",
      "Reliable Machine Learning",
      "LLM-Assisted Multimodal AI",
    ],
    interestsLabel: "Research interests",
    standings: "Challenge standings",
    evaluation: "Internal held-out evaluation",
  },
  manuscripts: {
    heading: {
      eyebrow: "Research Manuscripts",
      title: "Two first-author manuscripts under review",
    },
  },
  skills: {
    heading: {
      eyebrow: "Toolkit",
      title: "Technical & research skills",
      copy: "A deliberately broad toolkit for building, integrating, evaluating, and communicating technical work.",
    },
  },
  education: {
    heading: {
      eyebrow: "Education",
      title: "Academic foundation",
    },
  },
  competitions: {
    label: "Additional Work",
    title: "Hackathons & Competitions",
  },
  writing: {
    title: "Writing & Articles",
    intro:
      "I’m interested in how AI and technology shape healthcare, education, and society.",
    action: "Read my articles on Medium",
  },
  contact: {
    label: "Contact & availability",
    title: "Open to thoughtful product engineering and research collaboration.",
    availability:
      "Available for full-stack, backend, and AI-integration roles in Islamabad/Rawalpindi or remotely, as well as relevant research collaborations.",
    action: "Email Me",
  },
} as const;
