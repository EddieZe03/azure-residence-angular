import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, timer } from 'rxjs';
import { map, switchMap, shareReplay } from 'rxjs/operators';
import { ApiResponse, PropertyData } from '../models/property.model';

@Injectable({
  providedIn: 'root'
})
export class PropertyService {
  // Loads fictional demo data locally so the public showcase works without exposing
  // any private or staging backend endpoints. Swap with a live REST API URL if needed.
  private readonly apiUrl = '/data/demo-project.json';

  // Polls periodically so updates to the JSON reflect dynamically,
  // avoiding memory leaks by sharing the subscription via shareReplay(1).
  public propertyData$: Observable<PropertyData>;

  constructor(private http: HttpClient) {
    this.propertyData$ = timer(0, 60000).pipe(
      switchMap(() => this.http.get<ApiResponse>(this.apiUrl)),
      map(response => {
        if (response.response === 'SUCCESS') {
          return response.content;
        }
        throw new Error('Failed to fetch data');
      }),
      shareReplay(1)
    );
  }
}
