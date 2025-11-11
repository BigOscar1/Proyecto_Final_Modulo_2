import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { DoctorService } from '../../services/doctor.service';
import { Doctor } from '../../interface/doctor.interface';

import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { CommonModule } from '@angular/common';

declare var bootstrap: any;

@Component({
  selector: 'app-doctor-list',
  imports: [AsyncPipe, CommonModule],
  templateUrl: './doctor-list.html',
  styleUrl: './doctor-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class DoctorList {
  private doctorService = inject(DoctorService);
  private router = inject(Router);

  public doctors$: Observable<Doctor[]> = this.doctorService.getDoctors();
  public isDeleting = signal<number | null>(null);

  onAddDoctor(): void {
    this.router.navigate(['/doctor/create-doctor']);
  }

  onEditDoctor(id: number): void {
    this.router.navigate(['/doctor', id]);
  }

  selectedDoctor: Doctor | null = null;

  openModal(doctor: Doctor): void {
    this.selectedDoctor = doctor;
    setTimeout(() => {
      const modalElement = document.getElementById('doctorModal');
      if (modalElement) {
        const modal = new bootstrap.Modal(modalElement, {
          backdrop: 'static',
          keyboard: false,
        });
        modal.show();
      }
    });
  }

  onDeleteDoctor(id: number): void {
    if (confirm('¿Está seguro que desea eliminar este usuario?')) {
      this.isDeleting.set(id);
      this.doctorService.deleteDoctor(id).subscribe({
        next: () => {
          // Reload users list
          this.doctors$ = this.doctorService.getDoctors();
          this.isDeleting.set(null);
        },
        error: (error) => {
          console.error('Error deleting user:', error);
          this.isDeleting.set(null);
          alert('Error al eliminar el usuario');
        },
      });
    }
  }
}
