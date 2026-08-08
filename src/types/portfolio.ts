export interface SocialLink {
  platform: string;
  url: string;
  iconName: 'Github' | 'Linkedin' | 'Twitter' | 'Mail' | 'Globe';
}

export interface Bio {
  name: string;
  title: string;
  headline: string;
  location: string;
  availableForWork: boolean;
  aboutText: string[];
  socials: SocialLink[];
  resumeUrl?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string[];
  skills: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  category: 'Web' | 'AI/ML' | 'Mobile' | 'Tools';
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  image?: string;
}

export interface Skill {
  name: string;
  level?: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  icon?: string;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface ContactInfo {
  email: string;
  location: string;
  responseTime: string;
}

export interface PortfolioData {
  bio: Bio;
  experiences: Experience[];
  projects: Project[];
  skillCategories: SkillCategory[];
  contact: ContactInfo;
}
