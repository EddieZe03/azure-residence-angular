import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollAnimateDirective } from '../directives/scroll-animate.directive';
import { ImageModalService } from '../services/image-modal.service';

interface VirtualTour {
  title: string;
  type: string;
  image: string;
  subtitle: string;
}

@Component({
  selector: 'app-virtual-tours',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective],
  template: `
    <section class="py-24 bg-slate-50 overflow-hidden relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <!-- Header -->
        <div class="text-center mb-16" appScrollAnimate="fade-up">
          <span class="uppercase tracking-[0.2em] text-[#c39f60] text-xs md:text-sm font-bold block mb-3 md:mb-4">Immersive Experience</span>
          <h2 class="text-4xl md:text-5xl lg:text-6xl font-serif text-slate-900 mb-6 md:mb-8">Step Inside</h2>
          <div class="w-16 h-[2px] bg-[#c39f60] mx-auto mb-8"></div>
          <p class="text-slate-500 font-light text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Explore curated gallery previews of our sample spaces. Experience the calm architectural character of Azure Residence from the comfort of your screen.
          </p>
        </div>

        <!-- Tours Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <button *ngFor="let tour of tours; let i = index"
                  type="button"
                  (click)="previewSpace(tour.image, $event)"
                  appScrollAnimate="fade-up"
                  [animateDelay]="i * 0.15"
                  class="group relative aspect-[4/5] w-full text-left overflow-hidden rounded-sm cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 block focus:outline-none">
            
            <!-- Background Image -->
            <img [src]="tour.image" [alt]="tour.title" 
                 class="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                 referrerpolicy="no-referrer">
            
            <!-- Gradient Overlay -->
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
            
            <!-- Content -->
            <div class="absolute inset-0 p-8 flex flex-col justify-between">
              <!-- Top Badge -->
              <div class="flex items-center gap-2">
                <div class="w-8 h-8 rounded-full bg-[#c39f60]/90 backdrop-blur-sm flex items-center justify-center text-white">
                  <svg *ngIf="tour.type === 'INTERIOR'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
                  <svg *ngIf="tour.type === 'EXTERIOR'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                </div>
                <span class="text-[10px] font-bold tracking-widest uppercase text-white/90 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-sm border border-white/20">
                  {{ tour.type }}
                </span>
              </div>
              
              <!-- Bottom Info -->
              <div class="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 class="text-3xl font-serif text-white mb-2">{{ tour.title }}</h3>
                <p class="text-slate-300 font-light text-sm mb-6">{{ tour.subtitle }}</p>
                
                <div class="flex items-center gap-4 text-white">
                  <div class="w-12 h-12 bg-white text-slate-900 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-lg">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                  </div>
                  <span class="text-xs font-bold tracking-[0.15em] uppercase">Preview Space</span>
                </div>
              </div>
            </div>
            
            <!-- Hover border effect -->
            <div class="absolute inset-0 border-2 border-transparent group-hover:border-[#c39f60]/50 transition-colors duration-500 pointer-events-none rounded-sm"></div>
          </button>
        </div>
      </div>
    </section>
  `
})
export class VirtualToursComponent {
  private imageModalService = inject(ImageModalService);

  tours: VirtualTour[] = [
    {
      title: 'Type A Living',
      type: 'INTERIOR',
      subtitle: 'Sunlit Courtyard Preview',
      image: '/images/living.jpg'
    },
    {
      title: 'Master Suite',
      type: 'INTERIOR',
      subtitle: 'Calm Minimalist Preview',
      image: '/images/bedroom.jpg'
    },
    {
      title: 'Clubhouse Pool',
      type: 'EXTERIOR',
      subtitle: 'Resort Terrace Preview',
      image: '/images/clubhouse.jpg'
    }
  ];

  previewSpace(url: string, event: Event) {
    this.imageModalService.open(url, event);
  }
}
