// src/app/app.routes.ts

import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./features/about/about.component').then((m) => m.AboutComponent),
  },
  {
    path: 'academics',
    loadComponent: () =>
      import('./features/academics/academics.component').then(
        (m) => m.AcademicsComponent,
      ),
  },
  {
    path: 'admissions',
    loadComponent: () =>
      import('./features/admissions/admissions.component').then(
        (m) => m.AdmissionsComponent,
      ),
  },
  {
    path: 'faculty',
    loadComponent: () =>
      import('./features/faculty/faculty.component').then(
        (m) => m.FacultyComponent,
      ),
  },
  {
    path: 'gallery',
    loadComponent: () =>
      import('./features/gallery/gallery.component').then(
        (m) => m.GalleryComponent,
      ),
  },
  {
    path: 'news',
    loadComponent: () =>
      import('./features/news/news.component').then((m) => m.NewsComponent),
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./features/contact/contact.component').then(
        (m) => m.ContactComponent,
      ),
  },

  // --- Admin Routes - pages folder me hain ---
  {
    path: 'admin-login',
    loadComponent: () =>
      import('./pages/admin-login/admin-login.component').then(
        (m) => m.AdminLoginComponent,
      ),
  },
  {
    path: 'admin',
    loadComponent: () =>
      import('./pages/admin/admin.component').then((m) => m.AdminComponent),
    canActivate: [
      () => import('./core/guards/auth.guard').then((m) => m.authGuard),
    ],
  },

  // 404 fallback — koi bhi unknown route 404 page pe jayega
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/not-found.component').then(
        (m) => m.NotFoundComponent,
      ),
  },
];
