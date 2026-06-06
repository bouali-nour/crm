import { Routes } from '@angular/router';
import { AuthForgotPasswordComponent } from 'app/modules/auth/forgot-password/forgot-password.component';

export default [
    {
        path     : '',
        component: AuthForgotPasswordComponent, // Rbat direct m3a standalone component
    },
] as Routes;