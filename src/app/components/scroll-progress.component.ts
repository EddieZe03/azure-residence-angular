import { Component, HostListener, PLATFORM_ID, Inject, OnInit } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-scroll-progress',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed top-0 left-0 w-full h-1 z-50 pointer-events-none">
      <div 
        class="h-full bg-[#c39f60] transition-all duration-75 ease-out shadow-[0_0_10px_rgba(195,159,96,0.5)]" 
        [style.width.%]="scrollPercentage">
      </div>
    </div>
  `
})
export class ScrollProgressComponent implements OnInit {
  scrollPercentage = 0;
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit() {
    if (this.isBrowser) {
      this.updateScroll();
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (this.isBrowser) {
      this.updateScroll();
    }
  }

  private updateScroll() {
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
    if (windowHeight > 0) {
      this.scrollPercentage = Math.min(100, Math.max(0, (scrollPosition / windowHeight) * 100));
    } else {
      this.scrollPercentage = 0;
    }
  }
}
