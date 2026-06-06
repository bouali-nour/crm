import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AuthUtils } from 'app/core/auth/auth.utils';
import { UserService } from 'app/core/user/user.service';
import { environment } from 'environment/environment';
import { catchError, map, Observable, of, switchMap } from 'rxjs';
import { UserSignUp } from "../../modules/auth/model/UserSignUp";

@Injectable({ providedIn: 'root' })
export class AuthService {
    // 👈 PRO CONFIG: Rbat s7î7 m3a el endpoint mta3 el AuthController mte3na
    private readonly LOGIN_URL: string = 'http://localhost:8081/api/auth/login';
    private readonly SIGNUP_URL: string = 'http://localhost:8081/api/auth/register';
    
    private _authenticated: boolean = false;
    private _httpClient = inject(HttpClient);
    private _userService = inject(UserService);

    set accessToken(token: string) {
        localStorage.setItem('accessToken', token);
    }

    get accessToken(): string {
        return localStorage.getItem('accessToken') ?? '';
    }

    /**
     * Authentification professionnelle (Sign In) b-gestion des rôles
     */
/**
     * Authentification professionnelle (Sign In) b-gestion des rôles (RBAC)
     */
    signIn(credentials: any): Observable<any> {
        return this._httpClient.post(this.LOGIN_URL, {
            username: credentials.email, // Spring backend ya9ra usernameOrEmail hne
            password: credentials.password
        }).pipe(
            map((res: any) => { // 👈 EL FIX HNE: Node `=>` mrigla s7îha fil Angular!
                const response = res as any;
                
                if (response && response.token) {
                    this.accessToken = response.token;
                    this._authenticated = true;

                    // Sajjlo les informations mta3 el user fil UserService central mta3 Fuse
                    this._userService.user = {
                        id: response.id ? response.id.toString() : '1', 
                        username: response.username || '',
                        fullName: response.username || '', 
                        email: response.email || ''
                    };

                    // Sajjlo les rôles b-format JSON professional string fil LocalStorage
                    localStorage.setItem('user_roles', JSON.stringify(response.roles || []));
                    localStorage.setItem('username', response.username || '');
                }
                return response;
            })
        );
    }

    /**
     * Sign in using the access token (Auto-login refresh)
     */
    /**
     * Sign in using the access token (Auto-login refresh)
     */
    signInUsingToken(): Observable<any> {
        return of(true).pipe(
            switchMap(() => {
                this._authenticated = true;
                
                // 👈 FIX PRO: N-esta3mlou el cache direct mel LocalStorage mel ghir dependencies
                const savedUsername = localStorage.getItem('username') || 'Admin User';
                this._userService.user = {
                    id: '1',
                    username: savedUsername,
                    fullName: savedUsername
                };
                return of(true);
            })
        );
    }
    /**
     * Sign Out professional cleanup
     */
    signOut(): Observable<any> {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('user_roles');
        localStorage.removeItem('username');
        this._authenticated = false;
        return of(true);
    }

    /**
     * Sign Up / Registration of new accounts
     */
    signUp(user: UserSignUp): Observable<any> {
        return this._httpClient.post(this.SIGNUP_URL, user);
    }

    /**
     * Route guard helper to check roles dynamically
     */
    hasRole(requiredRole: string): boolean {
        const rolesStr = localStorage.getItem('user_roles');
        if (!rolesStr) return false;
        try {
            const roles: string[] = JSON.parse(rolesStr);
            return roles.includes(requiredRole);
        } catch (e) {
            return false;
        }
    }

    /**
     * Core guard checker mta3 Fuse template layout
     */
    check(): Observable<boolean> {
        if (this._authenticated) {
            return of(true);
        }

        if (!this.accessToken) {
            return of(false);
        }

        // Token simulation check bypass safely
        return this.signInUsingToken();
    }
}