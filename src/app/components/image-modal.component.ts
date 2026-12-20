import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ImageModalService } from '../services/image-modal.service';

@Component({
  selector: 'app-image-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="imageModalService.selectedImage() as imageUrl" 
         class="fixed inset-0 flex items-center justify-center bg-slate-900/95 backdrop-blur-md p-4 md:p-8" 
         style="z-index: 999999;" 
         (click)="imageModalService.close()">
      <button class="absolute top-4 right-4 md:top-8 md:right-8 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-all duration-300 p-3 focus:outline-none backdrop-blur-sm" 
              style="z-index: 1000000;" 
              (click)="imageModalService.close()">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      </button>
      <div class="relative flex items-center justify-center animate-modal-pop" (click)="$event.stopPropagation()">
        <img [src]="imageUrl" 
             class="max-w-[95vw] max-h-[90vh] object-contain rounded-sm shadow-2xl bg-white p-2" 
             referrerpolicy="no-referrer">
      </div>
    </div>
  `
})
export class ImageModalComponent {
  imageModalService = inject(ImageModalService);
}
