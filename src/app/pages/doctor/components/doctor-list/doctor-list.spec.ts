import { ComponentFixture, TestBed } from '@angular/core/testing';
import DoctorList from './doctor-list';
import { DoctorService } from '../../services/doctor.service';
import { Router } from '@angular/router';
import { Doctor, Gender } from '../../interface/doctor.interface';
import { of } from 'rxjs';

describe('DoctorList Component', () => {
  let component: DoctorList;
  let fixture: ComponentFixture<DoctorList>;
  let doctorService: jasmine.SpyObj<DoctorService>;
  let router: jasmine.SpyObj<Router>;

  const mockDoctors: Doctor[] = [
    {
      id: 1,
      fullname: 'JUAN PEREZ',
      ci: '1234567',
      email: 'juan@gmail.com',
      gender: Gender.MASCULINO,
      phone: '12345678',
      birthdate: new Date('2018-07-20'),
      specialtyId: 1,
      hospitalId: 1,
    },
    {
      id: 2,
      fullname: 'CINTHIA DABDOUB',
      ci: '1234567',
      email: 'cinthia@gmail.com',
      gender: Gender.FEMENINO,
      phone: '12345678',
      birthdate: new Date('1995-07-20'),
      specialtyId: 2,
      hospitalId: 2,
    },
  ];

  beforeEach(async () => {
    const doctorServiceSy = jasmine.createSpyObj('DoctorService', ['getDoctors', 'deleteDoctor']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [DoctorList],
      providers: [
        { provide: DoctorService, useValue: doctorServiceSy },
        { provide: Router, useValue: routerSpy },
      ],
    }).compileComponents();

    doctorService = TestBed.inject(DoctorService) as jasmine.SpyObj<DoctorService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;

    doctorService.getDoctors.and.returnValue(of(mockDoctors));

    fixture = TestBed.createComponent(DoctorList);
    component = fixture.componentInstance;
  });

  it('Should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should load doctors on initialization', (done) => {
    fixture.detectChanges();

    component.doctors$.subscribe((doctors) => {
      expect(doctors).toEqual(mockDoctors);
      expect(doctorService.getDoctors).toHaveBeenCalledTimes(1);
      done();
    });
  });

  it('should navigate to create doctor page when onAddDoctor is called', () => {
    component.onAddDoctor();
    expect(router.navigate).toHaveBeenCalledWith(['/doctor/create-doctor']);
  });

  it('should navigate to edit doctor page with correct id when onEditDoctor is called', () => {
    const doctorId = 2;
    component.onEditDoctor(doctorId);
    expect(router.navigate).toHaveBeenCalledWith(['/doctor', doctorId]);
  });

  it('should open modal and assign selectedDoctor', () => {
    const doctor = mockDoctors[0];
    component.openModal(doctor);
    expect(component.selectedDoctor).toEqual(doctor);
  });


});
