import { Component, HostListener, PLATFORM_ID, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-back-to-top',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button 
      (click)="scrollToTop()"
      class="fixed bottom-8 right-8 z-50 p-3 md:p-4 bg-slate-900 text-white rounded-full shadow-lg hover:bg-[#c39f60] hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 ease-out flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#c39f60] focus:ring-offset-2"
      [ngClass]="{
        'opacity-100 translate-y-0': isVisible,
        'opacity-0 translate-y-10 pointer-events-none': !isVisible
      }"
      aria-label="Back to top"
    >
      <svg class="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
      </svg>
    </button>
  `
})
export class BackToTopComponent {
  isVisible = false;
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (this.isBrowser) {
      // Show button when scrolled past approx hero section (500px)
      this.isVisible = window.scrollY > 500;
    }
  }

  scrollToTop() {
    if (this.isBrowser) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  }
}
