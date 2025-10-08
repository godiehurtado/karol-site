import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'servicios',
    loadComponent: () => import('./features/services/services').then((m) => m.Services),
  },
  {
    path: 'casos',
    loadComponent: () => import('./features/cases/cases').then((m) => m.Cases),
  },
  {
    path: 'sobre-karol',
    loadComponent: () => import('./features/about/about').then((m) => m.About),
  },
  {
    path: 'contacto',
    loadComponent: () => import('./features/contact/contact').then((m) => m.Contact),
  },
  { path: '**', redirectTo: '' },
];
