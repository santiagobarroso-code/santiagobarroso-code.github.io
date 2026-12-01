import { Localized } from './localized';

export type ProjectCategory = 'frontend' | 'backend' | 'fullstack' | 'mobile' | 'ai' | 'devops';

export interface ProjectImage {
  src: string;
  caption: Localized;
}

export interface ProjectLink {
  kind: 'code' | 'demo' | 'store';
  url: string;
  label?: Localized;
}

export interface Project {
  id: string;
  slug: string;
  title: Localized;
  summary: Localized;
  categories: ProjectCategory[];
  technologies: string[];
  coverImage?: string;
  featured: boolean;


  type: Localized;
  context: Localized;
  start: string;
  end: string | null;
  role: Localized;
  problem: Localized;
  solution: Localized;
  features: Localized<string[]>;
  challenges?: Localized<string[]>;
  results?: Localized<string[]>;
  nextSteps?: Localized<string[]>;
  gallery: ProjectImage[];
  links: ProjectLink[];
  codeOnRequest?: boolean;
}
