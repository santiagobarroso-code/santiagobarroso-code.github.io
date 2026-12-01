import { TestBed } from '@angular/core/testing';
import { ProjectsService } from './projects.service';

describe('ProjectsService', () => {
  let service: ProjectsService;

  beforeEach(() => {
    service = TestBed.inject(ProjectsService);
  });

  it('returns only featured projects', () => {
    const featured = service.getFeatured();
    expect(featured.length).toBeGreaterThan(0);
    expect(featured.every((project) => project.featured)).toBe(true);
  });

  it('finds a project by slug', () => {
    expect(service.getBySlug('gymtracker')?.id).toBe('gymtracker');
  });

  it('returns undefined for an unknown slug', () => {
    expect(service.getBySlug('does-not-exist')).toBeUndefined();
  });

  it('excludes the main featured project from the rotating list', () => {
    const main = service.getFeatured()[0];
    expect(service.getOthers()).not.toContain(main);
    expect(service.getOthers().length).toBe(service.getAll().length - 1);
  });

  it('filters projects by category', () => {
    const mobile = service.getByCategory('mobile');
    expect(mobile.length).toBeGreaterThan(0);
    expect(mobile.every((project) => project.categories.includes('mobile'))).toBe(true);
    expect(service.getByCategory('all').length).toBe(service.getAll().length);
  });

  it('uses unique slugs', () => {
    const slugs = service.getAll().map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
