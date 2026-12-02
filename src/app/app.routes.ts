import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        data: { seo: 'home' },
        loadComponent: () =>
          import('./features/home/pages/home-page').then((m) => m.HomePage),
      },
      {
        path: 'projects',
        data: { seo: 'projects' },
        loadComponent: () =>
          import('./features/projects/pages/projects-page').then((m) => m.ProjectsPage),
      },
      {
        path: 'projects/:slug',
        data: { seo: 'projects' },
        loadComponent: () =>
          import('./features/projects/pages/project-detail-page').then(
            (m) => m.ProjectDetailPage,
          ),
      },
      {
        path: 'about',
        data: { seo: 'about' },
        loadComponent: () =>
          import('./features/about/pages/about-page').then((m) => m.AboutPage),
      },
      {
        path: 'experience',
        data: { seo: 'experience' },
        loadComponent: () =>
          import('./features/experience/pages/experience-page').then((m) => m.ExperiencePage),
      },
      {
        path: 'contact',
        data: { seo: 'contact' },
        loadComponent: () =>
          import('./features/contact/pages/contact-page').then((m) => m.ContactPage),
      },
      {
        path: '**',
        data: { seo: 'notFound' },
        loadComponent: () =>
          import('./features/not-found/pages/not-found-page').then((m) => m.NotFoundPage),
      },
    ],
  },
];
