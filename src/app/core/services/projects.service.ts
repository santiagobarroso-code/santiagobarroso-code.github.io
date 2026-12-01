import { Injectable } from '@angular/core';
import { PROJECTS } from '../data/projects.data';
import { Project, ProjectCategory } from '../models/project';

/** Orden en que aparecen los filtros. */
const CATEGORY_ORDER: ProjectCategory[] = ['frontend', 'backend', 'fullstack', 'mobile', 'ai', 'devops'];

@Injectable({ providedIn: 'root' })
export class ProjectsService {
  private readonly projects: readonly Project[] = PROJECTS;

  getAll(): readonly Project[] {
    return this.projects;
  }

  getFeatured(): readonly Project[] {
    return this.projects.filter((project) => project.featured);
  }

  getOthers(): readonly Project[] {
    const main = this.getFeatured()[0];
    return this.projects.filter((project) => project !== main);
  }

  getBySlug(slug: string): Project | undefined {
    return this.projects.find((project) => project.slug === slug);
  }

  getCategories(): ProjectCategory[] {
    const used = new Set(this.projects.flatMap((project) => project.categories));
    return CATEGORY_ORDER.filter((category) => used.has(category));
  }

  getByCategory(category: ProjectCategory | 'all'): readonly Project[] {
    return category === 'all'
      ? this.projects
      : this.projects.filter((project) => project.categories.includes(category));
  }
}
