import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PropertyService } from './services/property.service';
import { HeroComponent } from './components/hero.component';
import { ProjectDetailsComponent } from './components/project-details.component';
import { LayoutsComponent } from './components/layouts.component';
import { VirtualToursComponent } from './components/virtual-tours.component';
import { ResourcesComponent } from './components/resources.component';
import { InquiryFormComponent } from './components/inquiry-form.component';
import { ScrollProgressComponent } from './components/scroll-progress.component';
import { NavbarComponent } from './components/navbar.component';
import { ScrollAnimateDirective } from './directives/scroll-animate.directive';
import { ImageModalComponent } from './components/image-modal.component';
import { BackToTopComponent } from './components/back-to-top.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HeroComponent, ProjectDetailsComponent, LayoutsComponent, VirtualToursComponent, ResourcesComponent, InquiryFormComponent, ScrollProgressComponent, NavbarComponent, ScrollAnimateDirective, ImageModalComponent, BackToTopComponent],
  template: `
    <div *ngIf="propertyService.propertyData$ | async as data; else loading" class="font-sans text-slate-900 bg-slate-50 min-h-screen selection:bg-amber-600 selection:text-white relative">
      <app-scroll-progress></app-scroll-progress>
      <app-navbar [projectName]="data.projectName || 'Property'" [logo]="data.logo"></app-navbar>
      
      <div id="hero" appScrollAnimate="fade-up">
        <app-hero [data]="data"></app-hero>
      </div>
      
      <div id="overview" appScrollAnimate="fade-up">
        <app-project-details></app-project-details>
      </div>
      
      <div id="layouts" appScrollAnimate="fade-up">
        <app-layouts [data]="data"></app-layouts>
      </div>

      <div id="virtual-tours" appScrollAnimate="fade-up">
        <app-virtual-tours></app-virtual-tours>
      </div>
      
      <div id="resources" appScrollAnimate="fade-up">
        <app-resources [data]="data"></app-resources>
      </div>
      
      <div appScrollAnimate="fade-up">
        <div id="contact">
          <app-inquiry-form [data]="data"></app-inquiry-form>
        </div>
        
        <footer class="bg-slate-900 py-12 text-center text-slate-400">
          <h2 class="text-xl font-serif text-white mb-4">{{ data.projectName }}</h2>
          <p class="text-sm font-light uppercase tracking-widest">
            &copy; {{ currentYear }} {{ data.projectName }}. All Rights Reserved.
          </p>
        </footer>
      </div>
      
      <app-back-to-top></app-back-to-top>
    </div>
    
    <ng-template #loading>
      <div class="font-sans min-h-screen bg-slate-50 animate-pulse">
        <!-- Navbar Skeleton -->
        <div class="fixed top-0 left-0 w-full h-[72px] bg-white border-b border-slate-200 z-50 flex justify-between items-center px-4 md:px-8">
          <div class="h-8 w-32 bg-slate-200 rounded-sm"></div>
          <div class="hidden md:flex items-center gap-8">
            <div class="h-4 w-16 bg-slate-200 rounded-sm"></div>
            <div class="h-4 w-16 bg-slate-200 rounded-sm"></div>
            <div class="h-4 w-16 bg-slate-200 rounded-sm"></div>
            <div class="h-10 w-32 bg-slate-200 rounded-sm"></div>
          </div>
        </div>

        <!-- Hero Skeleton -->
        <div class="h-[80vh] w-full bg-slate-200 flex flex-col items-center justify-center pt-16 px-4">
          <div class="h-4 w-48 bg-slate-300 rounded-sm mb-6"></div>
          <div class="h-24 w-24 bg-slate-300 rounded-full mb-10"></div>
          <div class="h-16 w-3/4 max-w-2xl bg-slate-300 rounded-sm mb-8"></div>
          <div class="h-4 w-1/2 max-w-xl bg-slate-300 rounded-sm mb-4"></div>
          <div class="h-4 w-1/3 max-w-md bg-slate-300 rounded-sm mb-12"></div>
          <div class="flex flex-col sm:flex-row gap-6">
            <div class="h-14 w-48 bg-slate-300 rounded-sm"></div>
            <div class="h-14 w-48 bg-slate-300 rounded-sm"></div>
          </div>
        </div>

        <!-- Project Details Skeleton -->
        <div class="py-24 max-w-7xl mx-auto px-4">
          <div class="text-center mb-16 flex flex-col items-center">
            <div class="h-4 w-32 bg-slate-200 rounded-sm mb-4"></div>
            <div class="h-10 w-96 max-w-full bg-slate-200 rounded-sm mb-8"></div>
            <div class="w-16 h-1 bg-slate-200 mb-8"></div>
            <div class="h-4 w-2/3 max-w-2xl bg-slate-200 rounded-sm mb-2"></div>
            <div class="h-4 w-1/2 max-w-xl bg-slate-200 rounded-sm"></div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="h-40 bg-white border border-slate-100 rounded-sm p-10 flex flex-col items-center justify-center">
               <div class="h-4 w-24 bg-slate-200 rounded-sm mb-4"></div>
               <div class="h-8 w-32 bg-slate-200 rounded-sm"></div>
            </div>
            <div class="h-40 bg-white border border-slate-100 rounded-sm p-10 flex flex-col items-center justify-center">
               <div class="h-4 w-24 bg-slate-200 rounded-sm mb-4"></div>
               <div class="h-8 w-32 bg-slate-200 rounded-sm"></div>
            </div>
            <div class="h-40 bg-white border border-slate-100 rounded-sm p-10 flex flex-col items-center justify-center">
               <div class="h-4 w-24 bg-slate-200 rounded-sm mb-4"></div>
               <div class="h-8 w-32 bg-slate-200 rounded-sm"></div>
            </div>
          </div>
        </div>
      </div>
    </ng-template>

    <app-image-modal></app-image-modal>
  `
})
export class AppComponent {
  currentYear = new Date().getFullYear();

  constructor(public propertyService: PropertyService) {}
}
