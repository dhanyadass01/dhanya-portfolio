export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  url: string;
  techStack: string[];
  category: 'Full-Stack' | 'E-Commerce' | 'AI Integration';
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Education {
  institution: string;
  location: string;
  period: string;
  degree: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}
