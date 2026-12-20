import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PropertyData } from '../models/property.model';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="p-6 bg-slate-50 border border-slate-100 rounded-sm text-center">
            <span class="block text-sm uppercase tracking-widest text-slate-400 mb-2">Total Units</span>
            <span class="block text-3xl font-serif text-slate-900">{{ data.totalUnit }}</span>
          </div>
          <div class="p-6 bg-slate-50 border border-slate-100 rounded-sm text-center">
            <span class="block text-sm uppercase tracking-widest text-slate-400 mb-2">Tenure</span>
            <span class="block text-3xl font-serif text-slate-900">{{ data.tenure }}</span>
          </div>
          <div class="p-6 bg-slate-50 border border-slate-100 rounded-sm text-center">
            <span class="block text-sm uppercase tracking-widest text-slate-400 mb-2">Location</span>
            <span class="block text-xl font-serif text-slate-900 mt-2">{{ data.city }}, {{ data.state }}</span>
          </div>
          <div class="p-6 bg-slate-50 border border-slate-100 rounded-sm text-center">
            <span class="block text-sm uppercase tracking-widest text-slate-400 mb-2">Contact</span>
            <span class="block text-xl font-serif text-slate-900 mt-2">{{ data.phoneNo }}</span>
          </div>
        </div>
      </div>
    </section>
  `
})
export class OverviewComponent {
  @Input({ required: true }) data!: PropertyData;
}
