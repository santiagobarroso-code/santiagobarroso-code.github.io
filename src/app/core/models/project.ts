import { Localized } from './localized';

export type ProjectCategory = 'frontend' | 'backend' | 'fullstack' | 'mobile' | 'devops';


export interface Project {
  id: string;
  slug: string;
  title: Localized;
  summary: Localized;
  categories: ProjectCategory[];
  technologies: string[];
  coverImage?: string;
  featured: boolean;
}