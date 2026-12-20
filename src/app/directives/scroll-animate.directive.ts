import { Directive, ElementRef, OnDestroy, OnInit, Input, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[appScrollAnimate]',
  standalone: true
})
export class ScrollAnimateDirective implements OnInit, OnDestroy {
  @Input() appScrollAnimate: 'fade-up' | 'fade-in' | 'fade-left' | 'fade-right' = 'fade-up';
  @Input() animateDelay: number = 0;
  
  private observer?: IntersectionObserver;
  private isBrowser: boolean;
  private isVisible = false;

  constructor(
    private el: ElementRef,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit() {
    if (!this.isBrowser) return;

    const element = this.el.nativeElement;
    
    // Set transition properties
    element.style.transition = `opacity 1s cubic-bezier(0.16, 1, 0.3, 1) ${this.animateDelay}s, transform 1s cubic-bezier(0.16, 1, 0.3, 1) ${this.animateDelay}s`;
    
    // Apply initial hidden styles immediately to prevent FOUC
    element.style.opacity = '0';
    if (this.appScrollAnimate === 'fade-up') element.style.transform = 'translateY(50px)';
    else if (this.appScrollAnimate === 'fade-left') element.style.transform = 'translateX(50px)';
    else if (this.appScrollAnimate === 'fade-right') element.style.transform = 'translateX(-50px)';

    // We use a rootMargin of -50px on bottom so the animation triggers a bit after it enters the viewport.
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.isVisible) {
          this.isVisible = true;
          this.playEnterAnimation(element);
        } else if (!entry.isIntersecting && this.isVisible) {
          this.isVisible = false;
          this.playLeaveAnimation(element);
        }
      });
    }, { 
      threshold: 0,
      rootMargin: '0px 0px -50px 0px' 
    });

    // Small timeout ensures the DOM has finished painting and rendering layout
    setTimeout(() => {
      this.observer?.observe(element);
    }, 100);
  }

  private playEnterAnimation(element: HTMLElement) {
    element.style.opacity = '1';
    element.style.transform = 'translate(0, 0)';
  }

  private playLeaveAnimation(element: HTMLElement) {
    // Only move slightly on leave so it doesn't distract
    element.style.opacity = '0';
    if (this.appScrollAnimate === 'fade-up') element.style.transform = 'translateY(20px)';
    else if (this.appScrollAnimate === 'fade-left') element.style.transform = 'translateX(20px)';
    else if (this.appScrollAnimate === 'fade-right') element.style.transform = 'translateX(-20px)';
  }

  ngOnDestroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}

