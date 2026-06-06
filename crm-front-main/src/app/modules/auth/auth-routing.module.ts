import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {NoAuthGuard} from 'app/core/auth/guards/noAuth.guard';
import {AuthSignUpComponent} from "./sign-up/sign-up.component";
import {AuthConfirmationRequiredComponent} from "./confirmation-required/confirmation-required.component";
import {AuthForgotPasswordComponent} from "./forgot-password/forgot-password.component";
import {AuthSignInComponent} from "./sign-in/sign-in.component";
import {AuthResetPasswordComponent} from "./reset-password/reset-password.component";
import {AuthSignOutComponent} from "./sign-out/sign-out.component";
import {AuthUnlockSessionComponent} from "./unlock-session/unlock-session.component";
import {AuthGuard} from "../../core/auth/guards/auth.guard";

const routes: Routes = [

    {
        path: 'sign-up',
        component: AuthSignUpComponent,
        canActivate: [NoAuthGuard]
    }, {
        path: 'sign-in',
        component: AuthSignInComponent,
        canActivate: [NoAuthGuard]
    },
    {
        path: 'confirmation-required',
        component: AuthConfirmationRequiredComponent,
        canActivate: [NoAuthGuard]
    },
    {
        path: 'forgot-password',
        component: AuthForgotPasswordComponent,
        canActivate: [NoAuthGuard]
    },
    {
        path: 'reset-password',
        component: AuthResetPasswordComponent,
        canActivate: [NoAuthGuard]
    },
    {
        path: 'sign-out',
        component: AuthSignOutComponent,
        canActivate: [AuthGuard]
    },
    {
        path: 'unlock-session',
        component: AuthUnlockSessionComponent,
        canActivate: [AuthGuard]
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class AuthRoutingModule {
}
