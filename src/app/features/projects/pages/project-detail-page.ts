import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { ProjectLink } from '../../../core/models/project';
import { I18nService } from '../../../core/services/i18n.service';
import { ProjectsService } from '../../../core/services/projects.service';
import { formatMonthYear } from '../../../core/utils/date-format';
import { Icon, IconName } from '../../../shared/components/icon/icon';
import { ImageViewer } from '../../../shared/components/image-viewer/image-viewer';

@Component({
  selector: 'app-project-detail-page',
  imports: [RouterLink, Icon, ImageViewer],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-detail-page.html',
  styleUrl: './project-detail-page.scss',
})
export class ProjectDetailPage {
  protected readonly i18n = inject(I18nService);
  private readonly projectsService = inject(ProjectsService);

  private readonly slug = toSignal(
    inject(ActivatedRoute).paramMap.pipe(map((params) => params.get('slug') ?? '')),
    { initialValue: '' },
  );

  protected readonly project = computed(() => this.projectsService.getBySlug(this.slug()));

  protected readonly period = computed(() => {
    const project = this.project();
    if (!project) {
      return '';
    }
    const lang = this.i18n.lang();
    const start = formatMonthYear(project.start, lang);
    const end = project.end ? formatMonthYear(project.end, lang) : this.i18n.t('projects.present');
    return `${start} — ${end}`;
  });

  protected linkLabel(link: ProjectLink): string {
    if (link.label) {
      return this.i18n.localize(link.label);
    }
    return this.i18n.t(`projects.${link.kind}`);
  }

  protected linkIcon(link: ProjectLink): IconName {
    return link.kind === 'code' ? 'github' : 'arrow-up-right';
  }
}
