import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PropertyData } from '../models/property.model';
import { ImageModalService } from '../services/image-modal.service';
import { ScrollAnimateDirective } from '../directives/scroll-animate.directive';

@Component({
  selector: 'app-resources',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective],
  template: `
    <section class="py-24 bg-white relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Header -->
        <div class="text-center mb-16" appScrollAnimate="fade-up">
          <span class="uppercase tracking-[0.2em] text-[#c39f60] text-xs md:text-sm font-bold block mb-3 md:mb-4">Project Resources</span>
          <h2 class="text-4xl md:text-5xl lg:text-6xl font-serif text-slate-900 mb-6 md:mb-8">Brochures & Documents</h2>
          <div class="w-16 h-[2px] bg-[#c39f60] mx-auto mb-8"></div>
          <p class="text-slate-500 font-light text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Download our detailed brochures and property documents to learn more about the exquisite offerings at {{ data.projectName || 'our property' }}.
          </p>
        </div>

        <!-- Documents Grid -->
        <div *ngIf="data.documents && data.documents.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          <div *ngFor="let doc of data.documents; let i = index" 
               appScrollAnimate="fade-up" 
               [animateDelay]="i * 0.15"
               class="bg-slate-50 border border-slate-100 rounded-sm p-10 flex flex-col items-center text-center group hover:shadow-xl hover:border-slate-200 transition-all duration-500">
            
            <div class="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 text-[#c39f60] shadow-sm group-hover:scale-110 group-hover:bg-[#c39f60] group-hover:text-white transition-all duration-500 border border-slate-100 group-hover:border-transparent">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            </div>
            
            <h3 class="text-xl font-serif text-slate-900 mb-8">{{ doc.value || 'Document' }}</h3>
            
            <a [href]="doc.url" target="_blank" rel="noopener noreferrer" 
               class="mt-auto px-6 py-3 bg-white border border-slate-200 text-slate-700 hover:text-slate-900 hover:border-slate-900 text-xs font-bold uppercase tracking-[0.15em] transition-colors shadow-sm hover:shadow-md flex items-center gap-2">
              View File
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
            </a>
          </div>
        </div>
        
        <!-- Location Map Header -->
        <div class="mt-12">
          <div class="text-center mb-16" appScrollAnimate="fade-up">
            <span class="uppercase tracking-[0.2em] text-[#c39f60] text-xs md:text-sm font-bold block mb-3 md:mb-4">Location</span>
            <h2 class="text-4xl md:text-5xl lg:text-6xl font-serif text-slate-900 mb-6 md:mb-8">Master Plan & Location Map</h2>
            <div class="w-16 h-[2px] bg-[#c39f60] mx-auto mb-8"></div>
          </div>
          
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
             <ng-container *ngIf="data.map && data.map.length > 0">
               <div *ngFor="let mapItem of data.map; let i = index" 
                     appScrollAnimate="fade-up"
                    [animateDelay]="i * 0.15"
                    class="bg-white p-2 border border-slate-100 shadow-md hover:shadow-lg transition-shadow duration-500 rounded-sm">
                 <div class="relative overflow-hidden w-full h-[400px] bg-slate-200 cursor-pointer group" (click)="openImage(mapItem.url, $event)">
                   <img [src]="mapItem.url" [alt]="mapItem.value || 'Master Plan'" class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105" referrerpolicy="no-referrer">
                   
                   <div class="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors duration-300 pointer-events-none"></div>
                   
                   <div class="absolute bottom-4 right-4 bg-[#1f2937] text-white px-4 py-2 flex items-center gap-2 rounded-sm shadow-md text-xs font-bold tracking-widest hover:bg-slate-900 transition-colors pointer-events-none group-hover:bg-slate-900">
                     <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"></path></svg>
                     VIEW FULL SIZE
                   </div>
                 </div>
               </div>
             </ng-container>

             <div appScrollAnimate="fade-up" [animateDelay]="0.3" [class.lg:col-span-2]="!data.map || data.map.length === 0" class="bg-white p-2 border border-slate-100 shadow-md hover:shadow-lg transition-shadow duration-500 rounded-sm flex flex-col">
               <div class="bg-[#111827] text-white p-4 flex items-center gap-3">
                 <svg class="w-5 h-5 text-[#c39f60]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                 <span class="font-serif text-lg tracking-wide">Location Map</span>
               </div>
               
               <div class="relative flex-grow w-full h-[342px] bg-slate-200">
                 <iframe 
                   src="https://maps.google.com/maps?q=3.1579,101.7116&t=m&z=14&output=embed&iwloc=near" 
                   width="100%" 
                   height="100%" 
                   style="border:0;" 
                   allowfullscreen="" 
                   loading="lazy" 
                   referrerpolicy="no-referrer-when-downgrade"
                   class="absolute inset-0">
                 </iframe>
                 
                 <a href="https://maps.google.com/maps?q=3.1579,101.7116" target="_blank" rel="noopener noreferrer" class="absolute top-4 left-4 bg-white text-blue-600 px-3 py-2 flex items-center gap-2 shadow-md text-sm font-medium hover:bg-slate-50 transition-colors z-10">
                   Open in Maps 
                   <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                 </a>
               </div>
             </div>
          </div>
        </div>

      </div>
    </section>
  `
})
export class ResourcesComponent {
  @Input() data!: PropertyData;
  imageModalService = inject(ImageModalService);

  openImage(url: string, event: Event) {
    this.imageModalService.open(url, event);
  }
}

