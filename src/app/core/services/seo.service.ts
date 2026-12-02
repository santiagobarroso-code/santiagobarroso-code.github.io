import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { I18nService } from './i18n.service';

export type SeoPage = 'home' | 'projects' | 'about' | 'experience' | 'contact' | 'notFound';

export interface SeoContent {
  title: string;
  description: string;
}

const SITE_URL = 'https://santiagobarroso-code.github.io';
const SITE_NAME = 'Santiago Barroso';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly router = inject(Router);
  private readonly i18n = inject(I18nService);
  private readonly document = inject(DOCUMENT);

  private readonly page = signal<SeoPage>('home');
  private readonly path = signal('/');
  private readonly override = signal<SeoContent | null>(null);

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => {
        let route = this.router.routerState.snapshot.root;
        while (route.firstChild) {
          route = route.firstChild;
        }
        this.page.set((route.data['seo'] as SeoPage | undefined) ?? 'home');
        this.path.set(event.urlAfterRedirects.split(/[?#]/)[0]);
      });

    effect(() => {
      const lang = this.i18n.lang();
      const page = this.page();
      const custom = this.override();

      const title = custom ? `${custom.title} · ${SITE_NAME}` : this.i18n.t(`seo.${page}.title`);
      const description = custom ? custom.description : this.i18n.t(`seo.${page}.description`);
      const url = SITE_URL + this.path();

      this.title.setTitle(title);
      this.meta.updateTag({ name: 'description', content: description });
      this.meta.updateTag({ property: 'og:title', content: title });
      this.meta.updateTag({ property: 'og:description', content: description });
      this.meta.updateTag({ property: 'og:url', content: url });
      this.meta.updateTag({ property: 'og:locale', content: lang === 'es' ? 'es_MX' : 'en_US' });
      this.meta.updateTag({ name: 'twitter:title', content: title });
      this.meta.updateTag({ name: 'twitter:description', content: description });
      this.setCanonical(url);
    });
  }

  /** Título y descripción propios (caso de estudio). null = volver a los de la ruta. */
  setOverride(content: SeoContent | null): void {
    this.override.set(content);
  }

  private setCanonical(url: string): void {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.rel = 'canonical';
      this.document.head.appendChild(link);
    }
    link.href = url;
  }
}
