export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights?: string[]; // Bolded or key parts extracted from description
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  details: string[];
  gpa?: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Publication {
  id: string; // e.g., "1", "2"
  authors: string;
  title: string;
  venue: string;
  year: string;
  type: 'Conference' | 'Journal';
}

export interface Achievement {
  year: string;
  title: string;
  organization?: string;
  description?: string;
  value?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string; // Lucide icon name mapping
  text: string;
}

export interface ResumeData {
  basics: {
    name: string;
    email: string;
    tagline: string;
  };
  socials: SocialLink[];
  history: Experience[];
  education: Education[];
  skills: SkillCategory[];
  publications: Publication[];
  achievements: Achievement[];
}