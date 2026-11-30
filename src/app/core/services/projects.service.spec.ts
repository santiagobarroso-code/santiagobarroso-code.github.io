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
});