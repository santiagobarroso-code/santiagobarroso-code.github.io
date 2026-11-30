import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Experience } from '../../../core/models/experience';
import { ExperienceService } from '../../../core/services/experience.service';
import { I18nService } from '../../../core/services/i18n.service';
import { formatMonthYear } from '../../../core/utils/date-format';
import { PageHeader } from '../../../shared/components/page-header/page-header';

@Component({
  selector: 'app-experience-page',
  imports: [PageHeader],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './experience-page.html',
  styleUrl: './experience-page.scss',
})
export class ExperiencePage {
  protected readonly i18n = inject(I18nService);
  protected readonly items = inject(ExperienceService).getAll();

  protected period(item: Experience): string {
    const lang = this.i18n.lang();
    const start = formatMonthYear(item.start, lang);
    const end = item.end ? formatMonthYear(item.end, lang) : this.i18n.t('experience.present');
    return `${start} — ${end}`;
  }
}