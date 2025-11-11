import { Hospital } from './../../../interfaces/hospital.interface';
import { Specialty } from './../../../interfaces/specialty.interface';

export interface DoctorInterface {
  doctors: Doctor[];
}

export interface Doctor {
  id: number;
  fullname: string;
  ci: string;
  email: string;
  gender: Gender;
  phone: string;
  birthdate: Date;
  specialtyId: number;
  hospitalId: number;
  specialty?: Specialty;
  hospital?: Hospital;
}

export enum Gender {
  FEMENINO = 'FEMENINO',
  MASCULINO = 'MASCULINO',
  OTROS = 'OTROS',
}

