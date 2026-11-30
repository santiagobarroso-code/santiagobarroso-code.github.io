import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Bento } from '../components/bento/bento';
import { ContactCta } from '../components/contact-cta/contact-cta';
import { Hero } from '../components/hero/hero';

@Component({
  selector: 'app-home-page',
  imports: [Hero, Bento, ContactCta],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero />
    <app-bento />
    <app-contact-cta />
  `,
})
export class HomePage {}