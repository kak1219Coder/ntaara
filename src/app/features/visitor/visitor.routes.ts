import { Routes } from '@angular/router';

export const VISITOR_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () => import('./home/home').then(m => m.HomeComponent)
    },
    {
        path: 'projects',
        loadComponent: () => import('./projects/project-list/project-list').then(m => m.ProjectListComponent)
    },
    {
        path: 'projects/:id',
        loadComponent: () => import('./projects/project-detail/project-detail').then(m => m.ProjectDetailComponent)
    },
    {
        path: 'services',
        loadComponent: () => import('./services/services').then(m => m.ServicesComponent)
    },
    {
        path: 'skills',
        loadComponent: () => import('./skills/skills').then(m => m.SkillsComponent)
    },
    {
        path: 'contact',
        loadComponent: () => import('./contact/contact').then(m => m.ContactComponent)
    }
];
