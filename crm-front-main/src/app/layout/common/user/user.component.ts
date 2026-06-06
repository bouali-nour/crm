import { BooleanInput } from '@angular/cdk/coercion';
import { NgClass, CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    Input,
    OnDestroy,
    OnInit,
    ViewEncapsulation,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { Router, RouterModule } from '@angular/router';
import { UserService } from 'app/core/user/user.service';
import { User } from 'app/core/user/user.types';
import { Subject, takeUntil } from 'rxjs';
import { AuthService } from "../../../core/auth/auth.service";

@Component({
    selector: 'user', 
    templateUrl: './user.component.html',
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush,
    exportAs: 'user',
    standalone: true,
    imports: [
        CommonModule,
        MatButtonModule,
        MatMenuModule,
        MatIconModule,
        NgClass,
        RouterModule,
        MatDividerModule,
    ],
})
export class UserComponent implements OnInit, OnDestroy {
    /* eslint-disable @typescript-eslint/naming-convention */
    static ngAcceptInputType_showAvatar: BooleanInput;
    /* eslint-enable @typescript-eslint/naming-convention */

    @Input() showAvatar: boolean = true;
    
    // 👈 FIX HNE: Rajja3na 'user' kima i-7ebbha el HTML, ama 3malna type 'any' bech ma3adch tatla3 hamra!
    user: any = null; 

    private _unsubscribeAll: Subject<any> = new Subject<any>();

    constructor(
        private _changeDetectorRef: ChangeDetectorRef,
        private _router: Router,
        private _userService: UserService,
        private _authService: AuthService,
    ) {}

    ngOnInit(): void {
        // Subscribe to user changes
        this._userService.user$
            .pipe(takeUntil(this._unsubscribeAll))
            .subscribe((userData: User) => {
                this.user = userData; // 👈 N-7ottou el data fil variable 'user'
                this._changeDetectorRef.markForCheck();
            });
    }

    ngOnDestroy(): void {
        this._unsubscribeAll.next(null);
        this._unsubscribeAll.complete();
    }

    updateUserStatus(status: string): void {
        if (!this.user) {
            return;
        }

        this._userService
            .update({
                ...this.user,
                status,
            })
            .subscribe();
    }

    signOut(): void {
        this._authService.signOut();
        this._router.navigate(['/sign-in']); 
    }
 // 👑 RE-MAPPING SUPREME: Redirection complète vers la page formulaire profil !
    showProfilAlert(): void {
        this._router.navigate(['/apps/profile']); 
    }

    showSettingsAlert(): void {
        // Safe redirect to employees layout view
        this._router.navigate(['/apps/settings']); 
    }

    showStatusAlert(): void {
        this._router.navigate(['/apps/status']); // 👑 THezzek direct l-page dynamic mta3 status layout!
    }
}