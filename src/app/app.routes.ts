import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
    // Visitor routes
    {
        path: '',
        loadChildren: () => import('./features/visitor').then(m => m.VISITOR_ROUTES)
    },

    // Admin routes
    {
        path: 'admin',
        loadChildren: () => import('./features/admin').then(m => m.ADMIN_ROUTES)
    },

    // Fallback route
    {
        path: '**',
        redirectTo: ''
    }
];
