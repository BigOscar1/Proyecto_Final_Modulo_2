import { Specialty } from './../interfaces/specialty.interface';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SpecialtyService {
  constructor() {}
  private httprequest = inject(HttpClient);
  public url: string = 'http://localhost:3000/specialties';

  getSpecialties(): Observable<Specialty[]> {
    return this.httprequest.get<Specialty[]>(this.url);
  }
}
