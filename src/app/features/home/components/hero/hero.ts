import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE } from '../../../../core/data/profile.data';
import { I18nService } from '../../../../core/services/i18n.service';
import { Icon } from '../../../../shared/components/icon/icon';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly i18n = inject(I18nService);
  protected readonly profile = PROFILE;

  protected readonly cvUrl = computed(() => PROFILE.cvUrl[this.i18n.lang()]);
}