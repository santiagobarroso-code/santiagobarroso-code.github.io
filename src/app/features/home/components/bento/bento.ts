import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Experience } from '../../../../core/models/experience';
import { Project } from '../../../../core/models/project';
import { ExperienceService } from '../../../../core/services/experience.service';
import { I18nService } from '../../../../core/services/i18n.service';
import { ProjectsService } from '../../../../core/services/projects.service';
import { SkillsService } from '../../../../core/services/skills.service';
import { Icon } from '../../../../shared/components/icon/icon';

@Component({
  selector: 'app-bento',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './bento.html',
  styleUrl: './bento.scss',
})
export class Bento {
  protected readonly i18n = inject(I18nService);

  private readonly featured = inject(ProjectsService).getFeatured();

  protected readonly mainProject: Project | undefined = this.featured[0];

  protected readonly otherProjects = this.featured.slice(1, 3);

  protected readonly experience = inject(ExperienceService).getAll().slice(0, 3);
  protected readonly skillGroups = inject(SkillsService).getGroups();

  protected featuredLabel(project: Project): string {
    const categories = project.categories.map((c) => this.i18n.t(`categories.${c}`));
    return [this.i18n.t('home.bento.featured'), ...categories].join(' · ');
  }

  protected period(item: Experience): string {
    if (item.endYear === null) {
      return `${item.startYear} — ${this.i18n.t('home.bento.present')}`;
    }
    return item.startYear === item.endYear
      ? `${item.startYear}`
      : `${item.startYear} — ${item.endYear}`;
  }

  protected projectNumber(index: number): string {
    return String(index + 2).padStart(2, '0');
  }
}