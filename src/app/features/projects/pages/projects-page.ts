import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ProjectCategory } from '../../../core/models/project';
import { I18nService } from '../../../core/services/i18n.service';
import { ProjectsService } from '../../../core/services/projects.service';
import { PageHeader } from '../../../shared/components/page-header/page-header';
import { Reveal } from '../../../shared/directives/reveal';
import { ProjectCard } from '../components/project-card/project-card';

type Filter = ProjectCategory | 'all';

@Component({
  selector: 'app-projects-page',
  imports: [PageHeader, ProjectCard, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './projects-page.html',
  styleUrl: './projects-page.scss',
})
export class ProjectsPage {
  protected readonly i18n = inject(I18nService);
  private readonly projectsService = inject(ProjectsService);

  /** "Todos" + solo las categorías que usa algún proyecto. */
  protected readonly filters: Filter[] = ['all', ...this.projectsService.getCategories()];

  protected readonly selected = signal<Filter>('all');

  protected readonly projects = computed(() => this.projectsService.getByCategory(this.selected()));

  protected filterLabel(filter: Filter): string {
    return filter === 'all' ? this.i18n.t('projects.all') : this.i18n.t(`categories.${filter}`);
  }

  protected select(filter: Filter): void {
    this.selected.set(filter);
  }
}
