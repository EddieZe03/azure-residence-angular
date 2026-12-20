import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { PropertyData } from '../models/property.model';
import { ScrollAnimateDirective } from '../directives/scroll-animate.directive';

@Component({
  selector: 'app-inquiry-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ScrollAnimateDirective],
  template: `
    <section class="py-32 bg-slate-900 border-t border-slate-800 overflow-hidden relative">
      <!-- Decorative background elements -->
      <div class="absolute top-0 right-0 w-1/2 h-full bg-slate-800/20 transform skew-x-12 translate-x-32 pointer-events-none"></div>
      
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24 items-center">
          <!-- Contact Info -->
          <div appScrollAnimate="fade-right" class="lg:col-span-2 flex flex-col justify-center text-white">
            <span class="uppercase tracking-[0.3em] text-[#c39f60] text-xs font-bold block mb-4 flex items-center gap-4">
              <span class="w-12 h-px bg-[#c39f60]"></span>
              Get in Touch
            </span>
            <h2 class="text-4xl md:text-5xl lg:text-6xl font-serif mb-10 leading-tight">Begin Your <br/><span class="italic text-slate-400">Journey Here</span></h2>
            
            <div *ngIf="data?.companyInfo" class="space-y-8 font-light text-lg">
              <div class="bg-white/5 p-8 rounded-sm backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors duration-300">
                <strong class="block text-xl font-serif font-medium mb-4 text-[#c39f60]">{{ data.companyInfo?.name }}</strong>
                <p class="text-slate-300">{{ data.companyInfo?.address1 }}<span *ngIf="data.companyInfo?.address2">, {{ data.companyInfo?.address2 }}</span></p>
                <p class="text-slate-300">{{ data.companyInfo?.postalCode }} {{ data.companyInfo?.city }}, {{ data.companyInfo?.state }}</p>
                <p class="text-slate-300">{{ data.companyInfo?.country }}</p>
              </div>
              
              <div class="pt-2">
                <a href="tel:+{{ data.companyInfo?.countryCode }}{{ data.companyInfo?.phoneNo }}" class="group flex items-center gap-4 text-slate-300 hover:text-white transition-colors p-4 -ml-4 rounded-sm hover:bg-white/5">
                  <span class="flex items-center justify-center w-12 h-12 rounded-full border border-slate-700 group-hover:border-[#c39f60] group-hover:bg-[#c39f60]/10 transition-all">
                    <svg class="w-5 h-5 text-[#c39f60]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                  </span>
                  <span class="text-xl tracking-wide">+{{ data.companyInfo?.countryCode }} {{ data.companyInfo?.phoneNo }}</span>
                </a>
                <a href="mailto:{{ data.companyInfo?.email }}" class="group flex items-center gap-4 text-slate-300 hover:text-white transition-colors p-4 -ml-4 rounded-sm hover:bg-white/5 mt-2">
                  <span class="flex items-center justify-center w-12 h-12 rounded-full border border-slate-700 group-hover:border-[#c39f60] group-hover:bg-[#c39f60]/10 transition-all">
                    <svg class="w-5 h-5 text-[#c39f60]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  </span>
                  <span class="text-lg">{{ data.companyInfo?.email }}</span>
                </a>
              </div>
            </div>
            <!-- Fallback -->
            <div *ngIf="!data?.companyInfo" class="text-slate-400 font-light text-lg">
              <p>Leave your details and our dedicated property consultants will get back to you with the latest information, floor plans, and exclusive offers.</p>
            </div>
          </div>

          <!-- Form -->
          <div appScrollAnimate="fade-left" [animateDelay]="0.2" class="lg:col-span-3 bg-white p-10 md:p-14 rounded-sm shadow-2xl relative">
            <div class="absolute -top-4 -right-4 w-24 h-24 bg-[#c39f60]/10 rounded-full blur-2xl"></div>
            
            <div class="mb-10 text-center">
              <h3 class="text-2xl font-serif text-slate-900">Register Your Interest</h3>
              <p class="text-slate-500 mt-2 text-sm">Fill out the form below to receive exclusive updates.</p>
            </div>
            
            <form [formGroup]="inquiryForm" (ngSubmit)="onSubmit()" class="space-y-8 relative z-10">
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <!-- Name -->
                <div class="relative group">
                  <input 
                    type="text" 
                    id="name" 
                    formControlName="name"
                    class="block w-full border-0 border-b-2 border-slate-200 bg-transparent py-3 px-0 text-slate-900 placeholder:text-transparent focus:border-[#c39f60] focus:ring-0 focus:outline-none sm:text-sm peer transition-colors"
                    [ngClass]="{'border-red-400': isFieldInvalid('name')}"
                    placeholder=" "
                  >
                  <label for="name" class="absolute top-3 z-10 pointer-events-none origin-[0] -translate-y-6 scale-75 transform text-sm text-slate-500 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-[#c39f60]">Full Name</label>
                  <p *ngIf="isFieldInvalid('name')" class="mt-2 text-xs text-red-500">Name is required</p>
                </div>

                <!-- Phone -->
                <div class="relative group">
                  <input 
                    type="tel" 
                    id="phone" 
                    formControlName="phone"
                    class="block w-full border-0 border-b-2 border-slate-200 bg-transparent py-3 px-0 text-slate-900 placeholder:text-transparent focus:border-[#c39f60] focus:ring-0 focus:outline-none sm:text-sm peer transition-colors"
                    [ngClass]="{'border-red-400': isFieldInvalid('phone')}"
                    placeholder=" "
                  >
                  <label for="phone" class="absolute top-3 z-10 pointer-events-none origin-[0] -translate-y-6 scale-75 transform text-sm text-slate-500 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-[#c39f60]">Phone Number</label>
                  <p *ngIf="isFieldInvalid('phone')" class="mt-2 text-xs text-red-500">Phone number is required</p>
                </div>
              </div>

              <!-- Email -->
              <div class="relative group">
                <input 
                  type="email" 
                  id="email" 
                  formControlName="email"
                  class="block w-full border-0 border-b-2 border-slate-200 bg-transparent py-3 px-0 text-slate-900 placeholder:text-transparent focus:border-[#c39f60] focus:ring-0 focus:outline-none sm:text-sm peer transition-colors"
                  [ngClass]="{'border-red-400': isFieldInvalid('email')}"
                  placeholder=" "
                >
                <label for="email" class="absolute top-3 z-10 pointer-events-none origin-[0] -translate-y-6 scale-75 transform text-sm text-slate-500 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-[#c39f60]">Email Address</label>
                <p *ngIf="isFieldInvalid('email')" class="mt-2 text-xs text-red-500">Please enter a valid email address</p>
              </div>

              <!-- Message -->
              <div class="relative group pt-4">
                <textarea 
                  id="message" 
                  formControlName="message"
                  rows="3"
                  class="block w-full border-0 border-b-2 border-slate-200 bg-transparent py-3 px-0 text-slate-900 placeholder:text-transparent focus:border-[#c39f60] focus:ring-0 focus:outline-none sm:text-sm peer transition-colors resize-none"
                  placeholder=" "
                ></textarea>
                <label for="message" class="absolute top-3 z-10 pointer-events-none origin-[0] -translate-y-6 scale-75 transform text-sm text-slate-500 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-[#c39f60]">Additional Notes (Optional)</label>
              </div>

              <!-- Submit -->
              <button 
                type="submit" 
                [disabled]="inquiryForm.invalid || isSubmitting"
                class="w-full bg-[#c39f60] hover:bg-[#b38f51] text-white py-5 rounded-sm font-semibold tracking-widest uppercase text-xs transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#c39f60] focus:ring-offset-2 focus:ring-offset-white disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3 mt-4 shadow-lg hover:shadow-xl hover:-translate-y-0.5 group"
              >
                <span *ngIf="!isSubmitting">Submit Inquiry</span>
                <span *ngIf="isSubmitting" class="flex items-center gap-3">
                  <svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </span>
                <svg *ngIf="!isSubmitting" class="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </button>
              
              <div *ngIf="isSuccess" class="p-4 bg-emerald-50 text-emerald-700 rounded-sm text-sm text-center border border-emerald-100 mt-6 font-medium">
                Thank you. A consultant will contact you shortly.
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  `
})
export class InquiryFormComponent {
  @Input({ required: true }) data!: PropertyData;

  isSubmitting = false;
  isSuccess = false;

  inquiryForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('', [Validators.required]),
    message: new FormControl('')
  });

  isFieldInvalid(fieldName: string): boolean {
    const field = this.inquiryForm.get(fieldName);
    return field ? (field.invalid && (field.dirty || field.touched)) : false;
  }

  onSubmit() {
    if (this.inquiryForm.invalid) {
      this.inquiryForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.isSuccess = false;

    // Simulate API call
    setTimeout(() => {
      this.isSubmitting = false;
      this.isSuccess = true;
      this.inquiryForm.reset();
      
      setTimeout(() => {
        this.isSuccess = false;
      }, 5000);
    }, 1500);
  }
}
