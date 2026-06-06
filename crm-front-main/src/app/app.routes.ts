import { Routes } from '@angular/router';
import { AuthGuard } from './core/auth/guards/auth.guard';
import { LayoutComponent } from './layout/layout.component';
import { ClientsComponent } from 'app/modules/crm/clients/clients.component';
export const appRoutes: Routes = [
    // Redirection par défaut au démarrage
    { path: '', pathMatch: 'full', redirectTo: 'dashboards/analytics' },

    // Core Secure Workspace Navigation Layout Environment
    {
        path: '',
        canActivate: [AuthGuard],
        canActivateChild: [AuthGuard],
        component: LayoutComponent,
        children: [
            // Dashboard Analytics Configuration Endpoint
            {
                path: 'dashboards/analytics',
                loadChildren: () => import('./modules/admin/dashboards/analytics/analytics.routes')
            },
            // 👑 FIXED ROUTING FOR EMPLOYEES LIST VIEW (LOAD CHILDREN SECURE DIRECT POINT)
            {
                path: 'apps/employees',
                loadChildren: () => import('./modules/admin/apps/contacts/contacts.routes')
            },
            {
                path: 'apps/leaves',
                loadComponent: () => import('./modules/admin/apps/leaves/leaves.component').then(m => m.LeavesComponent)
            },
            {
                path: 'apps/payroll',
                loadComponent: () => import('./modules/admin/apps/payroll/payroll.component').then(m => m.PayrollComponent)
            },// 👑 ZID HATHOM TA7T APPS/EMPLOYEES DIRECTEMENT:
            {
                path: 'apps/profile',
                loadComponent: () => import('./modules/admin/apps/contacts/contacts.component').then(m => m.ContactsComponent) 
                // 👈 Bypasna l-path bech i-7ell central layout mte3ek flawlessly!
            },
            {
                path: 'apps/settings',
                loadComponent: () => import('./modules/admin/apps/contacts/contacts.component').then(m => m.ContactsComponent)
            } ,
          
            // 👑 ZID HATHA S-TAR TA7T EMPLOYEES: Mapping direct de la page profil sur le formulaire pro !
{
    path: 'apps/profile',
    loadComponent: () => import('./modules/admin/apps/contacts/edit.component').then(m => m.EditContactComponent)
},
{
    path: 'apps/settings',
    loadComponent: () => import('./modules/admin/apps/contacts/edit.component').then(m => m.EditContactComponent)
},
{
    path: 'apps/status',
    loadComponent: () => import('./modules/admin/apps/contacts/edit.component').then(m => m.EditContactComponent)
},
{
        path: 'crm/clients',
        component: ClientsComponent
    },
            
        ]
    }
];