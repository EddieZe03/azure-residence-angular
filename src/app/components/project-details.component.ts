import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PropertyService } from '../services/property.service';
import { ImageModalService } from '../services/image-modal.service';
import { ScrollAnimateDirective } from '../directives/scroll-animate.directive';

@Component({
  selector: 'app-project-details',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective],
  template: `
    <section class="py-24 bg-slate-50 overflow-hidden">
      <div *ngIf="propertyService.propertyData$ | async as data; else loading" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div appScrollAnimate="fade-up" class="text-center mb-16 md:mb-20">
          <span class="uppercase tracking-[0.2em] text-amber-600 text-xs md:text-sm font-bold block mb-3 md:mb-4">Project Overview</span>
          <h2 class="text-4xl md:text-5xl lg:text-6xl font-serif text-slate-900 mb-6 md:mb-8">{{ data.projectName }}</h2>
          <div class="w-20 h-[2px] bg-amber-600 mx-auto mb-8 md:mb-10"></div>
          <p class="text-slate-600 max-w-3xl mx-auto text-lg md:text-xl font-light leading-relaxed px-4">
            {{ data.descriptionOverview }}
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          <div appScrollAnimate="fade-up" [animateDelay]="0" class="p-10 bg-white border border-slate-100 rounded-sm text-center shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group relative overflow-hidden">
            <div class="absolute inset-0 bg-gradient-to-br from-amber-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <span class="relative z-10 block text-xs md:text-sm uppercase tracking-widest text-slate-400 font-semibold mb-4 group-hover:text-amber-600 transition-colors">Total Units</span>
            <span class="relative z-10 block text-5xl font-serif text-slate-900">{{ data.totalUnit }}</span>
          </div>
          <div appScrollAnimate="fade-up" [animateDelay]="0.1" class="p-10 bg-white border border-slate-100 rounded-sm text-center shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group relative overflow-hidden">
            <div class="absolute inset-0 bg-gradient-to-br from-amber-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <span class="relative z-10 block text-xs md:text-sm uppercase tracking-widest text-slate-400 font-semibold mb-4 group-hover:text-amber-600 transition-colors">Tenure</span>
            <span class="relative z-10 block text-3xl font-serif text-slate-900 mt-2 uppercase tracking-wide">{{ data.tenure }}</span>
          </div>
          <div appScrollAnimate="fade-up" [animateDelay]="0.2" class="p-10 bg-white border border-slate-100 rounded-sm text-center shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group relative overflow-hidden">
            <div class="absolute inset-0 bg-gradient-to-br from-amber-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <span class="relative z-10 block text-xs md:text-sm uppercase tracking-widest text-slate-400 font-semibold mb-4 group-hover:text-amber-600 transition-colors">Location</span>
            <span class="relative z-10 block text-2xl font-serif text-slate-900 mt-3">{{ data.city }}, {{ data.state }}</span>
          </div>
        </div>

      <!-- Facilities & Amenities -->
        <div *ngIf="data.projectDetails && data.projectDetails.length > 0" class="mt-24 max-w-7xl mx-auto">
          <div appScrollAnimate="fade-up" class="text-center mb-12 md:mb-16">
            <span class="uppercase tracking-[0.2em] text-amber-600 text-xs md:text-sm font-bold block mb-3 md:mb-4">Facilities & Amenities</span>
            <h2 class="text-4xl md:text-5xl lg:text-6xl font-serif text-slate-900 mb-6 md:mb-8">Designed for Your Lifestyle</h2>
            <div class="w-16 h-[2px] bg-amber-600 mx-auto"></div>
          </div>
          
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
            <div *ngFor="let detail of data.projectDetails; let i = index" appScrollAnimate="fade-up" [animateDelay]="i * 0.1" class="group bg-white rounded-sm border border-slate-100 p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden relative flex flex-col items-center justify-center min-h-[200px]">
              <div class="absolute inset-0 bg-gradient-to-br from-amber-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div class="relative z-10 flex flex-col items-center justify-center w-full">
                <div class="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-amber-100 shadow-sm transition-all duration-500 group-hover:scale-110">
                  <img [src]="detail.imageUrl" [alt]="detail.name" class="w-10 h-10 object-contain opacity-70 group-hover:opacity-100 transition-opacity duration-500" referrerpolicy="no-referrer">
                </div>
                <h4 class="text-sm font-bold text-slate-900 uppercase tracking-widest whitespace-nowrap">{{ detail.name }}</h4>
              </div>
            </div>
          </div>
        </div>

        <!-- Additional Fees -->
        <div *ngIf="data.additionalFee && data.additionalFee.length > 0" class="mt-24 max-w-5xl mx-auto">
          <div appScrollAnimate="fade-up" class="text-center mb-12 md:mb-16">
            <span class="uppercase tracking-[0.2em] text-[#c39f60] text-xs md:text-sm font-bold block mb-3 md:mb-4">Investment Details</span>
            <h3 class="text-4xl md:text-5xl lg:text-6xl font-serif text-slate-900 mb-6 md:mb-8">Additional Fees</h3>
            <div class="w-16 h-[2px] bg-[#c39f60] mx-auto mb-8"></div>
            <p class="text-slate-500 font-light text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
              Transparent breakdown of additional costs associated with your new home at {{ data.projectName || 'Azure Residence' }}.
            </p>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div *ngFor="let fee of data.additionalFee; let i = index" 
                 appScrollAnimate="fade-up" 
                 [animateDelay]="i * 0.1" 
                 class="bg-slate-50 border border-slate-100 rounded-sm p-10 flex flex-col items-center text-center group hover:shadow-xl hover:border-slate-200 transition-all duration-500">
              
              <div class="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform duration-500 border border-slate-100">
                <img [src]="fee.imageUrl" [alt]="fee.name" class="w-10 h-10 object-contain opacity-80 group-hover:opacity-100 transition-opacity duration-500" referrerpolicy="no-referrer">
              </div>
              
              <h4 class="text-lg md:text-xl font-serif text-slate-900">{{ fee.name }}</h4>
              <p *ngIf="fee.description" class="text-slate-500 font-light text-sm mt-3">{{ fee.description }}</p>
            </div>
          </div>
        </div>

        <!-- Master Plan / Site Plan -->
        <div *ngIf="data.sitePlan" class="mt-32 max-w-5xl mx-auto">
          <div appScrollAnimate="fade-up" class="text-center mb-12 md:mb-16">
            <span class="uppercase tracking-[0.2em] text-amber-600 text-xs md:text-sm font-bold block mb-3 md:mb-4">Master Plan</span>
            <h2 class="text-4xl md:text-5xl lg:text-6xl font-serif text-slate-900 mb-6 md:mb-8">Project Site Plan</h2>
            <div class="w-16 h-[2px] bg-amber-600 mx-auto"></div>
          </div>
          <div appScrollAnimate="fade-up" class="bg-white p-4 md:p-6 shadow-xl border border-slate-100 rounded-sm cursor-pointer group relative" (click)="openImage(data.sitePlan, $event)">
            <img [src]="data.sitePlan" alt="Project Site Plan" class="enlarge-image-element w-full h-auto object-contain border border-slate-100 bg-slate-50 transition-transform duration-300 ease-out group-hover:scale-105" referrerpolicy="no-referrer" (click)="openImage(data.sitePlan, $event)">
            <div class="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/5 transition-colors duration-300 pointer-events-none rounded-sm"></div>
            <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <div class="bg-white/90 text-slate-900 w-16 h-16 rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"></path></svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <ng-template #loading>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-pulse">
          <div class="text-center mb-16 md:mb-20 flex flex-col items-center">
            <div class="h-4 w-32 bg-slate-200 rounded-sm mb-3 md:mb-4"></div>
            <div class="h-12 md:h-16 w-3/4 max-w-lg bg-slate-200 rounded-sm mb-6 md:mb-8"></div>
            <div class="w-20 h-[2px] bg-slate-200 mx-auto mb-8 md:mb-10"></div>
            <div class="space-y-3 w-full max-w-3xl flex flex-col items-center px-4">
              <div class="h-5 md:h-6 w-full bg-slate-200 rounded-sm"></div>
              <div class="h-5 md:h-6 w-5/6 bg-slate-200 rounded-sm"></div>
              <div class="h-5 md:h-6 w-4/6 bg-slate-200 rounded-sm"></div>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
            <div *ngFor="let i of [1, 2, 3]" class="p-10 bg-white border border-slate-100 rounded-sm flex flex-col items-center justify-center shadow-md">
              <div class="h-3 md:h-4 w-24 bg-slate-200 rounded-sm mb-4 md:mb-5"></div>
              <div class="h-10 md:h-12 w-32 bg-slate-200 rounded-sm"></div>
            </div>
          </div>
        </div>
      </ng-template>
    </section>
  `
})
export class ProjectDetailsComponent {
  propertyService = inject(PropertyService);
  imageModalService = inject(ImageModalService);

  openImage(url: string, event: Event) {
    this.imageModalService.open(url, event);
  }
}
