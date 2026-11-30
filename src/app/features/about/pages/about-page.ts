import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ABOUT } from '../../../core/data/about.data';
import { PROFILE } from '../../../core/data/profile.data';
import { I18nService } from '../../../core/services/i18n.service';
import { SkillsService } from '../../../core/services/skills.service';
import { Icon } from '../../../shared/components/icon/icon';
import { PageHeader } from '../../../shared/components/page-header/page-header';

@Component({
  selector: 'app-about-page',
  imports: [PageHeader, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about-page.html',
  styleUrl: './about-page.scss',
})
export class AboutPage {
  protected readonly i18n = inject(I18nService);
  protected readonly about = ABOUT;
  protected readonly skillGroups = inject(SkillsService).getAllGroups();

  protected readonly cvUrl = computed(() => PROFILE.cvUrl[this.i18n.lang()]);
}