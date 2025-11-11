import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'doctor',
    loadChildren: () => import('./pages/doctor/doctor.routes'),
  },
  {
    path: '**',
    redirectTo: 'doctor',
  },
];
