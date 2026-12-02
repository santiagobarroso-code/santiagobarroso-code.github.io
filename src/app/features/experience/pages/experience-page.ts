import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Experience } from '../../../core/models/experience';
import { ExperienceService } from '../../../core/services/experience.service';
import { I18nService } from '../../../core/services/i18n.service';
import { formatMonthYear } from '../../../core/utils/date-format';
import { ImageCarousel } from '../../../shared/components/image-carousel/image-carousel';
import { PageHeader } from '../../../shared/components/page-header/page-header';
import { Reveal } from '../../../shared/directives/reveal';

@Component({
  selector: 'app-experience-page',
  imports: [PageHeader, ImageCarousel, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './experience-page.html',
  styleUrl: './experience-page.scss',
})
export class ExperiencePage {
  protected readonly i18n = inject(I18nService);
  protected readonly items = inject(ExperienceService).getAll();

  /** "ago 2026 — Actualidad" o "jun 2025 — ago 2025" */
  protected period(item: Experience): string {
    const lang = this.i18n.lang();
    const start = formatMonthYear(item.start, lang);
    const end = item.end ? formatMonthYear(item.end, lang) : this.i18n.t('experience.present');
    return `${start} — ${end}`;
  }
}
