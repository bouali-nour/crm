import { Component, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

// Material Imports
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

// Fuse Imports
import { FuseAlertComponent } from '@fuse/components/alert';
import { fuseAnimations } from '@fuse/animations';
import { FuseAlertType } from '@fuse/components/alert';

@Component({
    selector: 'auth-sign-up',
    templateUrl: './sign-up.component.html',
    encapsulation: ViewEncapsulation.None,
    animations: fuseAnimations,
    standalone: true, // 👈 Standalone mode
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        RouterLink,
        MatFormFieldModule,
        MatInputModule,
        MatCheckboxModule,
        MatIconModule,
        MatButtonModule,
        MatProgressSpinnerModule,
        FuseAlertComponent
    ] // 👑 FIX SUPREME: Auto imports de tous les modules nécessaires
})
export class AuthSignUpComponent implements OnInit {
    @ViewChild('signUpNgForm') signUpNgForm!: NgForm;

    alert: { type: FuseAlertType; message: string } = {
        type: 'success',
        message: '',
    };
    signUpForm!: FormGroup;
    showAlert: boolean = false;

    constructor(
        private _formBuilder: FormBuilder,
        private _router: Router
    ) {}

    ngOnInit(): void {
        this.signUpForm = this._formBuilder.group({
            fullName: ['', Validators.required],
            username: ['', [Validators.required, Validators.email]],
            password: ['', Validators.required],
            rePassword: ['', Validators.required],
        });
    }

    /**
     * Sign Up professional mock logic
     */
    signUp(): void {
        if (this.signUpForm.invalid) {
            return;
        }

        this.signUpForm.disable();
        this.showAlert = false;

        setTimeout(() => {
            this.alert = {
                type: 'success',
                message: 'Compte créé avec succès ! Vous pouvez maintenant vous connecter.',
            };
            this.showAlert = true;
            
            // Redirection vers la page login après 2 secondes
            setTimeout(() => {
                this._router.navigate(['/sign-in']);
            }, 2000);
        }, 1500);
    }
}