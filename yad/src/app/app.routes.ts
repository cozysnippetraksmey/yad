// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { ProgramsPageComponent} from './pages/programs-page/programs-page.component';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'about', loadComponent: () => import('./pages/about/about.component').then(m => m.AboutComponent) },
  { path: 'programs', loadComponent: () => import('./pages/programs-page/programs-page.component').then(() => ProgramsPageComponent) },
  { path: 'impact', loadComponent: () => import('./pages/impact/impact.component').then(m => m.ImpactComponent) },
  { path: 'get-involved', loadComponent: () => import('./pages/get-involved/get-involved.component').then(m => m.GetInvolvedComponent) },
  { path: 'news', loadComponent: () => import('./pages/news/news.component').then(m => m.NewsComponent) },
  { path: 'contact', loadComponent: () => import('./pages/contact/contact.component').then(m => m.ContactComponent) },
  { path: 'donate', loadComponent: () => import('./pages/donate/donate.component').then(m => m.DonateComponent) },
  { path: '**', redirectTo: '' }
];
