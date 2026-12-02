import { DOCUMENT, DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

/**
 * Aparición suave al hacer scroll.
 *
 * Uso: <li appReveal>  o con retraso en ms: <li [appReveal]="120">
 * Los estilos (.reveal / .is-visible) están en src/styles/_base.scss.
 * Si el usuario pidió reducir el movimiento, el elemento se muestra directo.
 */
@Directive({
  selector: '[appReveal]',
  host: { class: 'reveal' },
})
export class Reveal {
  /** Retraso en milisegundos, para escalonar elementos de una lista. */
  readonly delay = input(0, {
    alias: 'appReveal',
    transform: (value: unknown) => Number(value) || 0,
  });

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const win = inject(DOCUMENT).defaultView;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const reducedMotion = win?.matchMedia('(prefers-reduced-motion: reduce)').matches ?? true;
      if (!win || reducedMotion || !('IntersectionObserver' in win)) {
        element.classList.add('is-visible');
        return;
      }

      element.style.transitionDelay = `${this.delay()}ms`;
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              element.classList.add('is-visible');
              observer.disconnect();
            }
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
      );
      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
