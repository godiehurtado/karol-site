import { Directive, ElementRef, OnInit, OnDestroy, inject, Input } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

@Directive({
  selector: '[reveal]',
  standalone: true,
})
export class RevealDirective implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);
  private io?: IntersectionObserver;

  @Input('reveal') direction: 'up' | 'left' | 'right' | 'zoom' = 'up';
  @Input() revealDelay = 0; // ms

  constructor(private el: ElementRef<HTMLElement>) {}

  ngOnInit() {
    const node = this.el.nativeElement;

    // En SSR no hay IO -> no animamos, dejamos visible
    if (!isPlatformBrowser(this.platformId)) return;

    node.classList.add('reveal', `reveal-${this.direction}`);
    node.style.setProperty('--reveal-delay', `${this.revealDelay}ms`);

    this.io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add('reveal-in');
          this.io?.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    this.io.observe(node);
  }

  ngOnDestroy() {
    this.io?.disconnect();
  }
}
