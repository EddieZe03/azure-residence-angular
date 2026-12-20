import { Component, Input, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PropertyData } from '../models/property.model';
import { ScrollAnimateDirective } from '../directives/scroll-animate.directive';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective],
  template: `
    <header class="relative min-h-[100svh] w-full flex items-center justify-center overflow-hidden pt-28 pb-24">
      <div class="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-75 ease-out will-change-transform scale-110" 
           [style.background-image]="'url(' + getBgImage() + ')'"
           [style.transform]="'translateY(' + scrollOffset() * 0.5 + 'px) scale(1.1)'"></div>
      <div class="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-900/60 to-slate-900/80"></div>
      <div appScrollAnimate="fade-up" class="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <span class="uppercase tracking-[0.3em] text-[#c39f60] text-xs md:text-sm font-bold mb-6 flex items-center gap-4">
          <span class="w-8 h-[1px] bg-[#c39f60]"></span>
          {{ data.descriptionSubTitle }}
          <span class="w-8 h-[1px] bg-[#c39f60]"></span>
        </span>
        
        <img *ngIf="data.logo" [src]="data.logo" alt="Logo" class="w-24 md:w-32 h-auto mb-10 object-contain drop-shadow-2xl transition-transform duration-700 hover:scale-105" referrerpolicy="no-referrer">
        
        <h1 class="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-serif mb-8 leading-tight drop-shadow-lg" style="text-shadow: 0 4px 12px rgba(0,0,0,0.3);">
          {{ data.descriptionTitle }}
        </h1>
        
        <p class="text-gray-200 text-base sm:text-lg md:text-xl font-light mb-12 max-w-3xl text-center leading-relaxed drop-shadow-md">
          {{ data.descriptionOverview }}
        </p>
        
        <div class="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto px-2 sm:px-0">
          <a *ngIf="data.video" [href]="data.video" target="_blank" rel="noopener noreferrer" 
             class="group flex items-center justify-center gap-4 w-full sm:w-auto bg-[#c39f60] text-white px-6 sm:px-8 py-4 rounded-sm transition-all duration-500 uppercase tracking-widest text-xs font-bold shadow-lg hover:shadow-2xl hover:bg-[#a6864d] hover:-translate-y-1">
            Watch Video Tour
            <span class="flex items-center justify-center w-8 h-8 rounded-full bg-white/20 group-hover:bg-white/30 transition-all duration-300">
              <svg class="w-3 h-3 ml-0.5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </span>
          </a>
          <a href="#overview" (click)="scrollTo('overview', $event)"
             class="group flex items-center justify-center gap-4 w-full sm:w-auto border border-white/40 bg-white/5 hover:bg-white/10 backdrop-blur-md text-white px-6 sm:px-8 py-4 rounded-sm transition-all duration-500 uppercase tracking-widest text-xs font-bold shadow-lg hover:shadow-xl hover:-translate-y-1">
            Explore Property
          </a>
        </div>
      </div>
      
      <!-- Scroll Down Indicator -->
      <div class="absolute bottom-10 inset-x-0 flex justify-center z-20 pointer-events-none">
        <div class="flex flex-col items-center gap-3 animate-bounce opacity-70">
          <span class="text-[10px] uppercase tracking-widest text-white/80 font-bold hidden md:block">Scroll</span>
          <div class="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center p-1">
            <div class="w-1 h-2 bg-white/80 rounded-full mt-1"></div>
          </div>
        </div>
      </div>
    </header>
  `
})
export class HeroComponent {
  @Input({ required: true }) data!: PropertyData;
  
  scrollOffset = signal(0);

  @HostListener('window:scroll', [])
  onScroll() {
    this.scrollOffset.set(window.scrollY);
  }

  getBgImage(): string {
    return this.data.imageList?.[0] || '/images/hero.jpg';
  }

  scrollTo(elementId: string, event: Event) {
    event.preventDefault();
    const element = document.getElementById(elementId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }
}
