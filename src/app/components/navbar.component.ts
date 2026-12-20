import { Component, HostListener, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav 
      class="fixed top-0 left-0 w-full z-40 transition-all duration-300 border-b"
      [ngClass]="{
        'bg-white/80 backdrop-blur-md shadow-sm border-slate-200/50 py-3': isScrolled,
        'bg-transparent border-transparent py-5': !isScrolled
      }"
    >
      <div class="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
        <!-- Logo / Title -->
        <a href="#" (click)="scrollTo('hero', $event)" class="flex items-center gap-3 text-xl font-serif font-bold tracking-wide transition-colors duration-300"
           [ngClass]="{'text-slate-900': isScrolled || isMobileMenuOpen, 'text-white': !isScrolled && !isMobileMenuOpen}">
          <img *ngIf="logo" [src]="logo" alt="Logo" class="h-8 w-auto object-contain transition-transform duration-300 hover:scale-105" referrerpolicy="no-referrer">
          {{ projectName }}
        </a>

        <!-- Desktop Menu -->
        <div class="hidden md:flex items-center gap-8">
          <a href="#overview" (click)="scrollTo('overview', $event)" 
             class="text-xs uppercase tracking-widest font-semibold transition-colors duration-300 hover:text-amber-500"
             [ngClass]="{'text-slate-600': isScrolled, 'text-gray-200': !isScrolled}">Overview</a>
          <a href="#layouts" (click)="scrollTo('layouts', $event)" 
             class="text-xs uppercase tracking-widest font-semibold transition-colors duration-300 hover:text-amber-500"
             [ngClass]="{'text-slate-600': isScrolled, 'text-gray-200': !isScrolled}">Layouts</a>
          <a href="#virtual-tours" (click)="scrollTo('virtual-tours', $event)" 
             class="text-xs uppercase tracking-widest font-semibold transition-colors duration-300 hover:text-amber-500"
             [ngClass]="{'text-slate-600': isScrolled, 'text-gray-200': !isScrolled}">Immersive</a>
          <a href="#resources" (click)="scrollTo('resources', $event)" 
             class="text-xs uppercase tracking-widest font-semibold transition-colors duration-300 hover:text-amber-500"
             [ngClass]="{'text-slate-600': isScrolled, 'text-gray-200': !isScrolled}">Resources</a>
          <a href="#contact" (click)="scrollTo('contact', $event)" 
             class="px-5 py-2.5 rounded-sm text-xs uppercase tracking-widest font-semibold transition-all duration-300 border bg-[#c39f60] text-white border-[#c39f60] hover:bg-slate-900 hover:border-slate-900 shadow-sm hover:shadow-md"
             [ngClass]="{
               'shadow-md': isScrolled
             }">Get in Touch</a>
        </div>

        <!-- Mobile Menu Toggle -->
        <button class="md:hidden p-2 -mr-2 transition-colors duration-300" (click)="toggleMobileMenu()"
                [ngClass]="{'text-slate-900': isScrolled || isMobileMenuOpen, 'text-white': !isScrolled && !isMobileMenuOpen}">
          <svg *ngIf="!isMobileMenuOpen" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg *ngIf="isMobileMenuOpen" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Mobile Menu Dropdown -->
      <div 
        class="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-b border-slate-100 overflow-hidden transition-all duration-300 ease-in-out"
        [style.maxHeight]="isMobileMenuOpen ? '400px' : '0'"
        [style.opacity]="isMobileMenuOpen ? '1' : '0'"
      >
        <div class="flex flex-col px-4 py-4 space-y-4">
          <a href="#overview" (click)="scrollTo('overview', $event)" class="text-sm uppercase tracking-widest font-semibold text-slate-600 hover:text-amber-600 p-2 border-b border-slate-50">Overview</a>
          <a href="#layouts" (click)="scrollTo('layouts', $event)" class="text-sm uppercase tracking-widest font-semibold text-slate-600 hover:text-amber-600 p-2 border-b border-slate-50">Layouts</a>
          <a href="#virtual-tours" (click)="scrollTo('virtual-tours', $event)" class="text-sm uppercase tracking-widest font-semibold text-slate-600 hover:text-amber-600 p-2 border-b border-slate-50">Immersive</a>
          <a href="#resources" (click)="scrollTo('resources', $event)" class="text-sm uppercase tracking-widest font-semibold text-slate-600 hover:text-amber-600 p-2 border-b border-slate-50">Resources</a>
          <a href="#contact" (click)="scrollTo('contact', $event)" class="text-sm uppercase tracking-widest font-semibold text-amber-600 hover:text-amber-700 p-2">Get in Touch</a>
        </div>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  @Input() projectName: string = 'Property';
  @Input() logo?: string;
  
  isScrolled = false;
  isMobileMenuOpen = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  scrollTo(elementId: string, event: Event) {
    event.preventDefault();
    this.isMobileMenuOpen = false; // Close menu on click
    
    const element = document.getElementById(elementId);
    if (element) {
      // Offset for fixed header (approx 80px)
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
