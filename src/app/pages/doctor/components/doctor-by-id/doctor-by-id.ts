import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DoctorService } from '../../services/doctor.service';
import { Gender } from '../../interface/doctor.interface';
import { SpecialtyService } from './../../../../services/specialty.service';
import { HospitalService } from './../../../../services/hospital.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-doctor-by-id',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './doctor-by-id.html',
  styleUrl: './doctor-by-id.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class DoctorById {
  [x: string]: any;
  private fb = inject(FormBuilder);
  private doctorService = inject(DoctorService);
  private SpecialtyService = inject(SpecialtyService);
  private HospitalService = inject(HospitalService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  public doctorForm: FormGroup;
  public isSubmitting = false;
  public isLoading = true;
  public doctorId: number = 0;

  specialtyOptions$ = this.SpecialtyService.getSpecialties();
  hospitalOptions$ = this.HospitalService.getHospitals();
  genderOptions = Object.values(Gender).map((value) => ({
    value,
    label: this.getGenderLabel(value),
  }));

  getGenderLabel(value: string): string {
    switch (value) {
      case Gender.FEMENINO:
        return Gender.FEMENINO;
      case Gender.MASCULINO:
        return Gender.MASCULINO;
      case Gender.OTROS:
        return Gender.OTROS;
      default:
        return value;
    }
  }

  constructor() {
    this.doctorForm = this.fb.group({
      id: [0],
      fullname: ['', [Validators.required, Validators.minLength(3)]],
      ci: ['', [Validators.required, Validators.minLength(7), Validators.maxLength(9)]],
      phone: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(8)]],
      email: ['', [Validators.required, Validators.email]],
      birthdate: ['', [Validators.required]],
      gender: ['', [Validators.required]],
      hospitalId: [0, [Validators.required]],
      specialtyId: [0, [Validators.required]],
    });

    this.doctorForm.get('fullname')?.valueChanges.subscribe((value) => {
      this.doctorForm.get('fullname')?.setValue(value.toUpperCase(), { emitEvent: false });
    });
    this.doctorForm.get('email')?.valueChanges.subscribe((value) => {
      this.doctorForm.get('email')?.setValue(value.toLowerCase(), { emitEvent: false });
    });
  }

  ngOnInit(): void {
    this.doctorId = Number(this.route.snapshot.paramMap.get('id'));

    if (this.doctorId) {
      this.loadDoctor();
    }
  }

  loadDoctor(): void {
    this.doctorService.getDoctorById(this.doctorId).subscribe({
      next: (doctor) => {
        if (doctor) {
          this.doctorForm.patchValue(doctor);
          this.isLoading = false;
        } else {
          this.router.navigate(['/doctors']);
        }
      },
      error: (error) => {
        console.error('Error loading doctor:', error);
        this.router.navigate(['/doctors']);
      },
    });
  }

  onSubmit(): void {
    if (this.doctorForm.valid) {
      this.isSubmitting = true;

      this.doctorService.updateDoctor(this.doctorId, this.doctorForm.value).subscribe({
        next: () => {
          this.router.navigate(['/doctors']);
        },
        error: (error) => {
          console.error('Error updating doctor:', error);
          this.isSubmitting = false;
        },
      });
    } else {
      Object.keys(this.doctorForm.controls).forEach((key) => {
        this.doctorForm.get(key)?.markAsTouched();
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/doctors']);
  }

  getErrorMessage(fieldname: string): string {
    const control = this.doctorForm.get(fieldname);

    if (control?.hasError('required')) {
      return `${fieldname} es requerido`;
    }

    if (control?.hasError('minlength')) {
      const minLength = control.errors?.['minlength'].requiredLength;
      return `${fieldname} debe tener al menor ${minLength} caracteres`;
    }

    if (control?.hasError('maxlength')) {
      const maxLength = control.errors?.['maxlength'].requiredLength;
      return `${fieldname} debe tener al menor ${maxLength} caracteres`;
    }

    if (control?.hasError('email')) {
      return `${fieldname} Formato de Correo de valido`;
    }

    return '';
  }

  isFieldInvalid(fieldName: string): boolean {
    const control = this.doctorForm.get(fieldName);
    return !!(control?.invalid && control?.touched);
  }
}
