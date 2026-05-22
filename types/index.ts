export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  longDescription: string;
  isPlayable?: boolean;
  isDashboardDemo?: boolean;
  isStoryDemo?: boolean;
}

export interface Skill {
  name: string;
  percent: number;
  category: "Frontend" | "Styles & Animations" | "Core Tools";
}

export interface Experience {
  year: string;
  title: string;
  company: string;
  description: string;
  tags: string[];
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
}
