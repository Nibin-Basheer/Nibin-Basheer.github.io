export type SkillIcon = 'layout' | 'server' | 'database' | 'components' | 'wrench' | 'plug';
export type MockupKind = 'costing' | 'claims' | 'finance' | 'licensing';

export interface Person {
  name: string;
  fullName: string;
  initials: string;
  title: string;
  subtitle: string;
  location: string;
  email: string;
  linkedin: string;
  linkedinLabel: string;
  github: string;
  githubLabel: string;
  resumeUrl: string;
  resumeFileName: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: SkillIcon;
  description: string;
  items: string[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  current: boolean;
  summary: string;
  contributions: string[];
  tech: string[];
}

export interface Project {
  id: string;
  title: string;
  domain: string;
  context: string;
  overview: string;
  problem: string;
  implementation: string;
  contribution: string;
  features: string[];
  tech: string[];
  mockup: MockupKind;
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export interface PortfolioData {
  person: Person;
  hero: { intro: string; rotatingWords: string[]; floatingBadges: string[] };
  about: {
    paragraphs: string[];
    highlights: { label: string; text: string }[];
    stats: { value: string; label: string }[];
    languages: string[];
  };
  skills: SkillGroup[];
  experience: Experience[];
  projects: Project[];
  education: Education[];
  nav: NavItem[];
}
