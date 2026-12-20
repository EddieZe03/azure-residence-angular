import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PropertyData } from '../models/property.model';
import { ImageModalService } from '../services/image-modal.service';
import { ScrollAnimateDirective } from '../directives/scroll-animate.directive';

@Component({
  selector: 'app-layouts',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective],
  template: `
    <section class="py-24 bg-white overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Header & Tabs -->
        <div class="mb-12" appScrollAnimate="fade-up">
          <div class="text-center mb-10">
            <span class="uppercase tracking-[0.2em] text-[#c39f60] text-xs md:text-sm font-bold block mb-3 md:mb-4">Unit Types</span>
            <h2 class="text-4xl md:text-5xl lg:text-6xl font-serif text-slate-900 mb-6 md:mb-8">Floor Plans</h2>
            <div class="w-16 h-[2px] bg-[#c39f60] mx-auto"></div>
          </div>
          <div class="flex flex-col lg:flex-row justify-between items-end gap-8">
            <div class="max-w-2xl">
              <p class="text-slate-500 font-light text-lg md:text-xl leading-relaxed">
                Discover spaces designed for modern living, offering perfect harmony between aesthetics and functionality. Each residence is meticulously planned.
              </p>
            </div>
            <div class="flex border border-slate-100 rounded-sm bg-white shadow-sm w-full lg:w-auto overflow-x-auto">
            <button 
              *ngFor="let layout of data.layouts; let i = index"
              (click)="setActiveTab(i)"
              class="px-8 py-4 text-xs font-semibold tracking-[0.15em] uppercase transition-all duration-300 whitespace-nowrap min-w-[120px]"
              [ngClass]="activeTabIndex === i ? 'bg-slate-900 text-white' : 'text-slate-400 bg-white hover:text-slate-900 hover:bg-slate-50'">
              {{ layout.name }}
            </button>
          </div>
          </div>
        </div>

        <!-- Active Layout Content -->
        <div class="relative min-h-[600px]">
          <ng-container *ngFor="let layout of data.layouts; let i = index">
            <div *ngIf="activeTabIndex === i"
                 class="animate-tab-fade-in bg-[#fafafa] border border-slate-100 p-8 lg:p-12 relative shadow-[0_2px_20px_rgba(0,0,0,0.02)] w-full">
              
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              
              <!-- Left Col: Info -->
              <div class="lg:col-span-5 flex flex-col justify-center pr-0 lg:pr-8">
                <h2 class="text-4xl lg:text-5xl font-serif text-slate-800 mb-4">{{ layout.name }}</h2>
                <p class="text-[#c39f60] font-semibold tracking-widest text-xs lg:text-sm uppercase mb-8" *ngIf="layout.layoutData?.description?.value">
                  {{ layout.layoutData.description.value[0] }}
                </p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-b border-slate-200 py-8 mb-8">
                  <div>
                    <span class="block text-[10px] lg:text-xs font-semibold tracking-widest uppercase text-slate-400 mb-2">Build-up Area</span>
                    <div class="flex items-baseline gap-2">
                      <span class="text-4xl font-light text-slate-700">{{ layout.buildUpArea }}</span>
                      <span class="text-[10px] lg:text-xs font-semibold tracking-widest uppercase text-slate-400">SQFT</span>
                    </div>
                  </div>
                  <div>
                    <span class="block text-[10px] lg:text-xs font-semibold tracking-widest uppercase text-slate-400 mb-2">Land Area</span>
                    <div class="flex items-baseline gap-2">
                      <span class="text-4xl font-light text-slate-700">{{ layout.landArea }}</span>
                      <span class="text-[10px] lg:text-xs font-semibold tracking-widest uppercase text-slate-400">SQFT</span>
                    </div>
                  </div>
                </div>
                <div class="mb-10" *ngIf="layout.layoutData?.layoutSpecification?.length">
                  <h4 class="text-xs font-bold tracking-[0.15em] uppercase text-slate-900 mb-5">Signature Features</h4>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div *ngFor="let spec of layout.layoutData.layoutSpecification" class="flex items-center gap-3 bg-white border border-slate-200 px-4 py-3 hover:border-slate-300 transition-colors">
                      <img [src]="spec.imageUrl" class="w-4 h-4 opacity-50 grayscale" alt="icon" referrerpolicy="no-referrer">
                      <span class="text-slate-500 text-[10px] font-bold tracking-wider uppercase truncate" [title]="spec.name">{{ spec.name }}</span>
                    </div>
                  </div>
                </div>
                <div class="flex flex-wrap gap-4 mt-8">
                  <a *ngIf="layout.layoutData?.document?.attachments?.length" [href]="layout.layoutData.document!.attachments[0].value" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2 bg-slate-900 hover:bg-[#c39f60] text-white px-8 py-4 text-xs font-semibold tracking-[0.15em] uppercase w-fit transition-colors duration-300 shadow-md">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                    Download Brochure
                  </a>
                </div>
              </div>
              <!-- Right Col: Visuals -->
              <div class="lg:col-span-7 space-y-4">
                <!-- Floor Plan Box -->
                <div class="bg-white p-6 lg:p-10 border border-slate-100 relative group shadow-sm flex items-center justify-center min-h-[350px] lg:min-h-[450px]" *ngIf="layout.layoutData?.floorPlan?.attachments?.length">
                  <!-- Decorative corners -->
                  <div class="absolute top-6 left-6 w-8 h-8 border-t border-l border-[#c39f60]/40"></div>
                  <div class="absolute top-6 right-6 w-8 h-8 border-t border-r border-[#c39f60]/40"></div>
                  <div class="absolute bottom-6 left-6 w-8 h-8 border-b border-l border-[#c39f60]/40"></div>
                  <div class="absolute bottom-6 right-6 w-8 h-8 border-b border-r border-[#c39f60]/40"></div>
                  
                  <img [src]="layout.layoutData.floorPlan.attachments[0].value" [alt]="layout.name" class="enlarge-image-element w-full h-[300px] lg:h-[400px] object-contain transition-transform duration-300 ease-out group-hover:scale-105" referrerpolicy="no-referrer">
                  
                  <button (click)="openImage(layout.layoutData.floorPlan.attachments[0].value, $event)" class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-900 text-white w-14 h-14 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#c39f60] hover:scale-110 shadow-xl cursor-pointer focus:outline-none">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                  </button>
                </div>
                <!-- Gallery Grid -->
                <div class="grid grid-cols-2 md:grid-cols-3 gap-2" *ngIf="layout.layoutData?.gallery?.attachments?.length">
                  <div *ngFor="let img of layout.layoutData.gallery.attachments.slice(0, 6)" class="aspect-[4/3] bg-slate-100 overflow-hidden relative group cursor-pointer" (click)="openImage(img.value, $event)">
                    <img [src]="img.value" [alt]="img.fileName" class="enlarge-image-element w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-110" referrerpolicy="no-referrer">
                    <div class="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                    <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                      <div class="bg-white/90 text-slate-900 w-10 h-10 rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </ng-container>
        </div>
      </div>
    </section>
  `
})
export class LayoutsComponent {
  @Input({ required: true }) data!: PropertyData;
  activeTabIndex = 0;
  imageModalService = inject(ImageModalService);

  setActiveTab(index: number) {
    this.activeTabIndex = index;
  }

  openImage(url: string, event: Event) {
    this.imageModalService.open(url, event);
  }
}

