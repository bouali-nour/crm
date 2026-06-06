import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {AuthRoutingModule} from './auth-routing.module';
import {SharedModule} from "../../shared/shared.module";
import {AuthSignUpComponent} from "./sign-up/sign-up.component";
import {AuthConfirmationRequiredComponent} from "./confirmation-required/confirmation-required.component";
import {AuthForgotPasswordComponent} from "./forgot-password/forgot-password.component";
import {AuthResetPasswordComponent} from "./reset-password/reset-password.component";
import {AuthUnlockSessionComponent} from "./unlock-session/unlock-session.component";
import {AuthSignInComponent} from "./sign-in/sign-in.component";
import {AuthSignOutComponent} from "./sign-out/sign-out.component";
import {MaterialModule} from "../../shared/material.module";


@NgModule({
    declarations: [
        AuthSignUpComponent,
        AuthSignInComponent,
        AuthSignOutComponent,
        AuthConfirmationRequiredComponent,
        AuthForgotPasswordComponent,
        AuthResetPasswordComponent,
        AuthResetPasswordComponent,
        AuthUnlockSessionComponent,

    ],
    imports: [
        CommonModule,
        AuthRoutingModule,
        SharedModule,
        MaterialModule,

    ],
})
export class AuthModule {
}
