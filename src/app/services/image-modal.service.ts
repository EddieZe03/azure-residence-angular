import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ImageModalService {
  selectedImage = signal<string | null>(null);

  open(url: string, event: Event) {
    event.preventDefault();
    event.stopPropagation();
    this.selectedImage.set(url);
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.selectedImage.set(null);
    document.body.style.overflow = '';
  }
}
