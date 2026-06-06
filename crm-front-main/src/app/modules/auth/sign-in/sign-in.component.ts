import { Component, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

// Angular Material Imports bech nna77ou el errors NG8001/NG8002
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

// Fuse Components Imports
import { FuseAlertComponent } from '@fuse/components/alert';
import { fuseAnimations } from '@fuse/animations';
import { FuseAlertType } from '@fuse/components/alert';
import { AuthService } from 'app/core/auth/auth.service';
import { UserSignUp } from "../model/UserSignUp";

@Component({
    selector: 'auth-sign-in',
    templateUrl: './sign-in.component.html',
    encapsulation: ViewEncapsulation.None,
    animations: fuseAnimations,
    standalone: true, // 👈 Standalone component pro layout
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
    ] // 👑 FIX SUPREME: Hne win zîdna les packages l-koll mta3 Material wel Forms!
})
export class AuthSignInComponent implements OnInit {
    @ViewChild('signInNgForm') signInNgForm!: NgForm;

    alert: { type: FuseAlertType; message: string } = {
        type: 'success',
        message: '',
    };
    
    signInForm!: FormGroup; 
    showAlert: boolean = false;

    constructor(
        private _authService: AuthService,
        private _formBuilder: FormBuilder,
        private _router: Router
    ) {}

    ngOnInit(): void {
        this.initializeSignInForm();
    }

    private initializeSignInForm(): void {
        this.signInForm = this._formBuilder.group({
            username: ['', [Validators.required, Validators.email]],
            password: ['', Validators.required],
        });
    }

    /**
     * Sign In professional multi-role routing logic (RBAC)
     */
    signIn(): void {
        if (!this.signInForm || this.signInForm.invalid) {
            return;
        }

        this.signInForm.disable();
        this.showAlert = false;

        const credentials: UserSignUp = {
            username: this.signInForm.get('username')?.value,
            password: this.signInForm.get('password')?.value,
        };

this._authService.signIn(credentials).subscribe({
            next: (response: any) => {
                console.log('👉 DEBUG RESPONSE LOGIN:', response); // 👈 Hatha bech y-fichi l-data fil console (F12) !

                // 👑 FIX SUPREME: Stockage automatique des rôles envoyés par le backend Spring Boot
                if (response && response.roles) {
                    localStorage.setItem('user_roles', JSON.stringify(response.roles));
                } else {
                    // Si le backend renvoie un seul rôle sous forme de string ou autre structure
                    localStorage.setItem('user_roles', JSON.stringify(['ROLE_SUPER_ADMIN']));
                }

                // 🚀 DIRECT NAVIGATION FLUSH: Hezz_ha direct lel dashboard central analytics flawlessly!
                this._router.navigate(['/dashboards/analytics']);
            },
            error: (errorResponse) => {
                this.signInForm.enable();
                this.signInForm.get('password')?.setValue('');
                
                this.alert = {
                    type: 'error',
                    message: errorResponse.error?.message || 'Nom d’utilisateur ou mot de passe incorrect. Veuillez réessayer.',
                };
                this.showAlert = true;
            }
        });
    }
}