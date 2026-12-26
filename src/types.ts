export interface PortfolioLink {
  href: string;
  label: string;
}

export interface ClientProjectDetails {
  role: string;
  period: string;
  thumbnail: { src: string; alt: string; width: number; height: number };
  liveUrl: string;
  description: string;
  contributions: string[];
}

export interface ProjectRecord {
  id: string;
  title: string;
  tech: string;
  role?: string;
  links?: PortfolioLink[];
  description: string;
  achievements?: string[];
  type?: string;
  clientDetails?: ClientProjectDetails;
  featured?: boolean;
}

export type Project = ProjectRecord & { category: "professional" | "independent" };

export interface ResumeData {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  socials: {
    linkedin: string;
    github: string;
    leetcode: string;
    medium: string;
  };
  summary: string;
  experience: {
    role: string;
    company: string;
    location: string;
    period: string;
    achievements: string[];
  }[];
  education: {
    degree: string;
    institution: string;
    location: string;
    period: string;
    cvData: string;
    coursework?: string;
  }[];
  academicFoundation: {
    degree: string;
    institution: string;
    period: string;
  }[];
  skills: {
    frontend: string[];
    backend: string[];
    databases: string[];
    ai_ml: string[];
    medical_ai: string[];
    deep_learning: string[];
    research: string[];
    libraries: string[];
    programming: string[];
    tools: string[];
  };
  projects: {
    professional: ProjectRecord[];
    independent: ProjectRecord[];
  };
  research: {
    title: string;
    publication: string;
    status: string;
    description: string;
    authors: string[];
    links?: PortfolioLink[];
    details?: string[];
    metrics?: { label: string; value: string }[];
    standings?: string[];
    note?: string;
  }[];
  manuscripts: {
    title: string;
    authors: string[];
    status: string;
    description: string;
  }[];
  achievements: {
    title: string;
    period: string;
    distinction?: string;
    venue?: string;
    links?: PortfolioLink[];
    description?: string;
  }[];
}

export interface MatchResponse {
  score: number;
  summary: string;
  positives: string[];
  gaps: string[];
  questions: {
    question: string;
    response: string;
  }[];
  usingFallback?: boolean;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
}
