import { Routes } from '@angular/router';

export const postsRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/post-list/post-list.component').then((m) => m.PostListComponent),
  },
  {
    path: 'create',
    loadComponent: () =>
      import('./components/post-form/post-form.component').then((m) => m.PostFormComponent),
  },
  {
    path: 'edit/:id',
    loadComponent: () =>
      import('./components/post-form/post-form.component').then((m) => m.PostFormComponent),
  },
];
