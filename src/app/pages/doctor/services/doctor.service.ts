import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Doctor } from '../interface/doctor.interface';

@Injectable({
  providedIn: 'root',
})
export class DoctorService {
  constructor() {}
  private httprequest = inject(HttpClient);
  public url: string = 'http://localhost:3000/doctors';

  getDoctors(): Observable<Doctor[]> {
    return this.httprequest.get<Doctor[]>(`${this.url}?_expand=specialty&_expand=hospital`);
  }
  getDoctorById(id: number): Observable<Doctor> {
    return this.httprequest.get<Doctor>(`${this.url}/${id}`);
  }

  createDoctor(doctor: Doctor): Observable<Doctor> {
    return this.httprequest.post<Doctor>(this.url, doctor);
  }

  updateDoctor(id: number, doctor: Doctor): Observable<Doctor> {
    return this.httprequest.put<Doctor>(`${this.url}/${id}`, doctor);
  }

  deleteDoctor(id: number): Observable<void> {
    return this.httprequest.delete<void>(`${this.url}/${id}`);
  }
}
