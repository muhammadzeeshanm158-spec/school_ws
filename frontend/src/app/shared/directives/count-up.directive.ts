// src/app/shared/directives/count-up.directive.ts

import { Directive, ElementRef, Input, OnInit, inject } from '@angular/core';

@Directive({
  selector: '[appCountUp]',
  standalone: true
})
export class CountUpDirective implements OnInit {
  // Input se hum target number lenge (jaise data-count="28")
  @Input() appCountUp: number | string = 0;
  
  private el = inject(ElementRef);

  ngOnInit() {
    const target = parseInt(this.appCountUp as string, 10);
    if (isNaN(target)) return;

    const duration = 3500; // 3.5 seconds (jitna purane JS mein tha)
    const start = performance.now();
    const element = this.el.nativeElement;

    // Jab element screen pe dikhe tab counter start karo (IntersectionObserver)
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        observer.disconnect(); // Ek baar chalne ke baad band kar do
        this.animate(element, target, duration, start);
      }
    }, { threshold: 0.2 });

    observer.observe(element);
  }

  private animate(element: HTMLElement, target: number, duration: number, start: number) {
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // Easing function (smooth animation ke liye)
      const eased = 1 - Math.pow(1 - progress, 3);
      
      element.textContent = Math.floor(eased * target).toLocaleString('en-US');
      
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        element.textContent = target.toLocaleString('en-US');
      }
    };
    requestAnimationFrame(step);
  }
}