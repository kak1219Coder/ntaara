import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

export const ADMIN_ROUTES: Routes = [
    {
        path: 'login',
        loadComponent: () => import('./auth/login/login').then(m => m.LoginComponent)
    },
    {
        path: '',
        loadComponent: () => import('./layout/layout').then(m => m.AdminLayoutComponent),
        canActivate: [authGuard],
        children: [
            {
                path: 'dashboard',
                loadComponent: () => import('./dashboard/dashboard').then(m => m.DashboardComponent)
            },
            {
                path: 'projects',
                loadComponent: () => import('./projects-management/projects-management').then(m => m.ProjectsManagementComponent)
            },
            {
                path: 'services',
                loadComponent: () => import('./services-management/services-management').then(m => m.ServicesManagementComponent)
            },
            {
                path: 'skills',
                loadComponent: () => import('./skills-management/skills-management').then(m => m.SkillsManagementComponent)
            },
            {
                path: 'messages',
                loadComponent: () => import('./messages/messages').then(m => m.MessagesComponent)
            },
            {
                path: 'profile',
                loadComponent: () => import('./profile-settings/profile-settings').then(m => m.ProfileSettingsComponent)
            },
            {
                path: '',
                redirectTo: 'dashboard',
                pathMatch: 'full'
            }
        ]
    }
];
