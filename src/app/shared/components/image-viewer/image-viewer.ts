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

/**
 * Visor de imágenes a pantalla completa dentro de la misma página.
 * Usa <dialog> nativo: cierra con Esc, mantiene el foco dentro y oscurece el fondo.
 * Teclado: ← y → cambian de imagen.
 */
@Component({
  selector: 'app-image-viewer',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-viewer.html',
  styleUrl: './image-viewer.scss',
})
export class ImageViewer {
  protected readonly i18n = inject(I18nService);
  private readonly document = inject(DOCUMENT);

  readonly images = input.required<ProjectImage[]>();

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly index = signal(0);
  protected readonly current = computed(() => this.images()[this.index()]);

  /** "3 / 9" */
  protected readonly counter = computed(() => `${this.index() + 1} / ${this.images().length}`);

  open(index: number): void {
    this.index.set(index);
    this.dialog().nativeElement.showModal();
    this.document.documentElement.style.overflow = 'hidden';
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  protected onClose(): void {
    this.document.documentElement.style.overflow = '';
  }

  protected previous(): void {
    const total = this.images().length;
    this.index.update((value) => (value - 1 + total) % total);
  }

  protected next(): void {
    this.index.update((value) => (value + 1) % this.images().length);
  }

  protected onDialogClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (this.images().length < 2) {
      return;
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.previous();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.next();
    }
  }
}
