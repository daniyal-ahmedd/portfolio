export interface SocialLink {
  platform: string;
  url: string;
  iconName: 'Github' | 'Linkedin' | 'Mail';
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

export interface ProjectBenchmark {
  label: string;
  value: string;
  detail?: string;
}

export interface ProjectCodeSnippet {
  language: string;
  filename: string;
  code: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  category: 'Web' | 'AI/ML' | 'Mobile' | 'Tools' | 'Quant';
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  architectureSteps?: string[];
  benchmarks?: ProjectBenchmark[];
  codeSnippet?: ProjectCodeSnippet;
}

export interface Skill {
  name: string;
  level?: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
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

export interface PipelineNode {
  id: string;
  label: string;
  sublabel?: string;
  iconName: 'Activity' | 'Server' | 'Database' | 'Cpu' | 'Layers' | 'Smartphone' | 'Zap' | 'Brain' | 'Cloud';
  status?: string;
  latency?: string;
  targetProjectId?: string;
}

export interface PipelineMode {
  id: string;
  title: string;
  iconName: 'Zap' | 'Server' | 'Brain' | 'Smartphone';
  badge: string;
  tagline: string;
  description: string;
  colorTheme: 'emerald' | 'cyan' | 'purple' | 'amber';
  nodes: PipelineNode[];
  telemetry: {
    latency: string;
    throughput: string;
    efficiency: string;
    activeStatus: string;
  };
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  grade?: string;
}

export interface PortfolioData {
  bio: Bio;
  pipelineModes: PipelineMode[];
  experiences: Experience[];
  education: Education[];
  projects: Project[];
  skillCategories: SkillCategory[];
  contact: ContactInfo;
}
