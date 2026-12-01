import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../../../../core/models/project';
import { I18nService } from '../../../../core/services/i18n.service';
import { Icon } from '../../../../shared/components/icon/icon';

const MAX_TECH = 4;

@Component({
  selector: 'app-project-card',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss',
})
export class ProjectCard {
  protected readonly i18n = inject(I18nService);

  readonly project = input.required<Project>();

  protected readonly visibleTech = computed(() => this.project().technologies.slice(0, MAX_TECH));
  protected readonly hiddenTechCount = computed(() =>
    Math.max(0, this.project().technologies.length - MAX_TECH),
  );

  protected readonly categoryLabel = computed(() =>
    this.project()
      .categories.map((c) => this.i18n.t(`categories.${c}`))
      .join(' · '),
  );
}
