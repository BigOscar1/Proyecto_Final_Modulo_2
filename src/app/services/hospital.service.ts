import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Hospital } from '../interfaces/hospital.interface';

@Injectable({
  providedIn: 'root',
})
export class HospitalService {
  constructor() {}
  private httprequest = inject(HttpClient);
  public url: string = 'http://localhost:3000/hospitals';

  getHospitals(): Observable<Hospital[]> {
    return this.httprequest.get<Hospital[]>(this.url);
  }
}
