import { Injectable } from '@angular/core';
import { PROJECTS } from '../data/projects.data';
import { Project } from '../models/project';

@Injectable({ providedIn: 'root' })
export class ProjectsService {
  private readonly projects: readonly Project[] = PROJECTS;

  getAll(): readonly Project[] {
    return this.projects;
  }

  getFeatured(): readonly Project[] {
    return this.projects.filter((project) => project.featured);
  }

  getBySlug(slug: string): Project | undefined {
    return this.projects.find((project) => project.slug === slug);
  }
}