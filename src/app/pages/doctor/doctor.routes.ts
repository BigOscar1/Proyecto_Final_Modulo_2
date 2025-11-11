import { Routes } from '@angular/router';

export const doctorRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/doctor-list/doctor-list'),
  },
  {
    path: 'create-doctor',
    loadComponent: () => import('./components/doctor-create/doctor-create'),
  },
  {
    path: ':id',
    loadComponent: () => import('./components/doctor-by-id/doctor-by-id'),
  },
  {
    path: '**',
    redirectTo: '',
  },
];

export default doctorRoutes;
