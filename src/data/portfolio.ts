import type { ExperienceRange } from "@/lib/experience";
import rawPortfolioData from "./portfolio.json";

export interface ExperienceItem extends ExperienceRange {
  organization: string;
  role: string;
  location: string;
  highlights: string[];
}

export interface ExperienceMetric {
  label: string;
  value: string;
  detail: string;
}

export interface EducationItem {
  institution: string;
  university: string;
  degree: string;
  cgpa: string;
  period: string;
  location: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export type ProjectCategory = "Systems & AI" | "Full-Stack" | "Platform";

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  repoUrl: string;
  liveUrl?: string;
  metrics: ProjectMetric[];
  tags: string[];
  featured: boolean;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  tags: string[];
  summary: string;
  sections: {
    heading: string;
    body: string[];
  }[];
}

export interface PortfolioData {
  identity: {
    name: string;
    roleLine: string;
    availability: string;
    location: string;
    relocationNote: string;
    lastUpdated: string;
    headlineLines: [string, string, string];
    bio: string;
    primaryStack: string;
    focus: string;
    email: string;
    phone: string;
    githubUrl: string;
    linkedinUrl: string;
    resumeUrl: string;
  };
  experiences: ExperienceItem[];
  experienceMetrics: ExperienceMetric[];
  projects: ProjectItem[];
  skills: {
    primaryColumns: {
      title: string;
      items: string[];
    }[];
    specialized: {
      title: string;
      items: string[];
    };
  };
  education: EducationItem[];
  posts: BlogPost[];
}

/** Typed portfolio dataset backed by src/data/portfolio.json for zero-DB /admin updates. */
export const portfolioData: PortfolioData = rawPortfolioData as PortfolioData;
