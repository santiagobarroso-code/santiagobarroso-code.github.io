import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Experience } from '../../../../core/models/experience';
import { Project } from '../../../../core/models/project';
import { ExperienceService } from '../../../../core/services/experience.service';
import { I18nService } from '../../../../core/services/i18n.service';
import { ProjectsService } from '../../../../core/services/projects.service';
import { SkillsService } from '../../../../core/services/skills.service';
import { yearOf } from '../../../../core/utils/date-format';
import { Icon } from '../../../../shared/components/icon/icon';

/** Cada cuánto cambian las dos tarjetas pequeñas de proyectos. */
const ROTATION_MS = 7000;

@Component({
  selector: 'app-bento',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './bento.html',
  styleUrl: './bento.scss',
})
export class Bento {
  protected readonly i18n = inject(I18nService);
  private readonly projectsService = inject(ProjectsService);

  protected readonly mainProject: Project | undefined = this.projectsService.getFeatured()[0];

  private readonly others = this.projectsService.getOthers();
  private readonly allProjects = this.projectsService.getAll();

  private readonly step = signal(0);

  private readonly hovering = signal(false);

  protected readonly userPaused = signal(false);

  protected readonly canRotate = signal(false);

  protected readonly visibleProjects = computed(() => {
    const total = this.others.length;
    if (total <= 2) {
      return this.others;
    }
    const first = (this.step() * 2) % total;
    return [this.others[first], this.others[(first + 1) % total]];
  });

  protected readonly experience = inject(ExperienceService).getAll().slice(0, 3);
  protected readonly skillGroups = inject(SkillsService).getGroups();

  constructor() {
    const destroyRef = inject(DestroyRef);
    const win = inject(DOCUMENT).defaultView;

    // Solo en el navegador y después de pintar la página.
    afterNextRender(() => {
      const reducedMotion = win?.matchMedia('(prefers-reduced-motion: reduce)').matches ?? true;
      if (reducedMotion || this.others.length <= 2 || !win) {
        return;
      }
      this.canRotate.set(true);

      const id = win.setInterval(() => {
        if (!this.hovering() && !this.userPaused()) {
          this.step.update((value) => value + 1);
        }
      }, ROTATION_MS);
      destroyRef.onDestroy(() => win.clearInterval(id));
    });
  }

  protected setHovering(value: boolean): void {
    this.hovering.set(value);
  }

  protected togglePause(): void {
    this.userPaused.update((value) => !value);
  }

  protected featuredLabel(project: Project): string {
    const categories = project.categories.map((c) => this.i18n.t(`categories.${c}`));
    return [this.i18n.t('home.bento.featured'), ...categories].join(' · ');
  }

  protected projectNumber(project: Project): string {
    return String(this.allProjects.indexOf(project) + 1).padStart(2, '0');
  }

  protected period(item: Experience): string {
    const start = yearOf(item.start);
    if (item.end === null) {
      return `${start} — ${this.i18n.t('home.bento.present')}`;
    }
    const end = yearOf(item.end);
    return start === end ? `${start}` : `${start} — ${end}`;
  }
}
