import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  ElementRef,
  computed,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { ProjectImage } from '../../../core/models/project';
import { I18nService } from '../../../core/services/i18n.service';
import { Icon } from '../icon/icon';
import { ImageViewer } from '../image-viewer/image-viewer';

/**
 * Carrusel horizontal de capturas.
 * - Se desliza con el dedo, con la rueda/trackpad o con los botones ← →.
 * - Cada captura se detiene alineada (scroll-snap).
 * - Al hacer clic en una captura se abre en grande en el visor.
 */
@Component({
  selector: 'app-image-carousel',
  imports: [Icon, ImageViewer],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-carousel.html',
  styleUrl: './image-carousel.scss',
})
export class ImageCarousel {
  protected readonly i18n = inject(I18nService);
  private readonly win = inject(DOCUMENT).defaultView;

  readonly images = input.required<ProjectImage[]>();
  /** Nombre accesible del carrusel, por ejemplo "Capturas de mi trabajo en Club Alpha". */
  readonly label = input('');

  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');

  protected readonly index = signal(0);
  protected readonly counter = computed(() => `${this.index() + 1} / ${this.images().length}`);
  protected readonly isFirst = computed(() => this.index() === 0);
  protected readonly isLast = computed(() => this.index() === this.images().length - 1);

  protected previous(): void {
    this.goTo(this.index() - 1);
  }

  protected next(): void {
    this.goTo(this.index() + 1);
  }

  /** Al deslizar a mano, actualiza el contador con la captura más cercana. */
  protected onScroll(): void {
    const track = this.track().nativeElement;
    const slides = Array.from(track.children) as HTMLElement[];
    let closest = 0;
    let smallest = Number.POSITIVE_INFINITY;
    slides.forEach((slide, i) => {
      const distance = Math.abs(slide.offsetLeft - track.scrollLeft);
      if (distance < smallest) {
        smallest = distance;
        closest = i;
      }
    });
    this.index.set(closest);
  }

  private goTo(target: number): void {
    const total = this.images().length;
    const i = Math.min(Math.max(target, 0), total - 1);
    const track = this.track().nativeElement;
    const slide = track.children[i] as HTMLElement | undefined;
    if (!slide) {
      return;
    }
    const reducedMotion = this.win?.matchMedia('(prefers-reduced-motion: reduce)').matches ?? true;
    track.scrollTo({ left: slide.offsetLeft, behavior: reducedMotion ? 'auto' : 'smooth' });
    this.index.set(i);
  }
}
