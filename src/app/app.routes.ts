import { Routes } from '@angular/router';
import { Layout } from './src/app/core/layout/layout';

export const routes: Routes = [
    {
        path: '',
        component: Layout,
        children: [
            {
                // Caminho ajustado para 'modules' (minúsculo)
                path: 'tutores',
                loadComponent: () => import('./src/app/modules/tutores/tutores').then(m => m.Tutores) 
            },
            {
                // Caminho ajustado para 'modules' (minúsculo)
                path: 'pets',
                loadComponent: () => import('./src/app/modules/pets/pets').then(m => m.Pets)
            },
            {
                path: '', 
                redirectTo: 'tutores',
                pathMatch: 'full'
            }
        ]
    },// 
    {
      
        path: 'login',
        loadComponent: () => import('./src/app/modules/auth/login/login').then(m => m.LoginComponent)
    },
    {
        path: '**',
        redirectTo: 'tutores'
    }
];
