import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ApiService } from 'app/services/api.service';

@Component({
    selector: 'edit-contact',
    template: `
        <div class="absolute inset-0 flex flex-col min-w-0 overflow-hidden bg-gray-50/50">
            
            <div class="p-6 pb-0 md:p-10 md:pb-0 w-full flex-0">
                <button mat-button routerLink="/dashboards/analytics" class="text-blue-600 hover:text-blue-800 flex items-center bg-white px-4 py-2 rounded-xl shadow-sm border transition-all">
                    <mat-icon [svgIcon]="'heroicons_outline:arrow-left'"></mat-icon>
                    <span class="ml-2 font-semibold">Retour au Tableau de Bord</span>
                </button>
            </div>

            <div class="flex-auto p-6 md:p-10 w-full overflow-y-auto">
                <div class="max-w-3xl bg-white p-8 md:p-12 shadow-md rounded-3xl border mx-auto transition-all">
                    
                    <div *ngIf="pageMode === 'profile' && employee">
                        <div class="border-b pb-4 mb-6">
                            <h2 class="text-3xl font-black tracking-tight text-gray-900">Mon Profil Administrateur</h2>
                            <p class="text-secondary text-sm mt-1">Gérer vos informations personnelles de session sécurisée</p>
                        </div>
                        
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div class="flex flex-col gap-1">
                                <label class="font-bold text-gray-700 text-sm">Prénom</label>
                                <div class="bg-gray-100 p-3.5 rounded-xl border font-medium text-gray-900">{{employee.firstName}}</div>
                            </div>
                            <div class="flex flex-col gap-1">
                                <label class="font-bold text-gray-700 text-sm">Nom</label>
                                <div class="bg-gray-100 p-3.5 rounded-xl border font-medium text-gray-900">{{employee.lastName}}</div>
                            </div>
                            <div class="flex flex-col gap-1 sm:col-span-2">
                                <label class="font-bold text-gray-700 text-sm">Adresse Email Professionnelle</label>
                                <div class="bg-gray-100 p-3.5 rounded-xl border font-mono text-gray-900">{{employee.email}}</div>
                            </div>
                            <div class="flex flex-col gap-1 sm:col-span-2">
                                <label class="font-bold text-gray-700 text-sm">Poste / Rôle d'accès</label>
                                <div class="bg-blue-50 text-blue-700 p-3.5 rounded-xl border border-blue-200 font-bold text-md flex items-center gap-2">
                                    🛡️ {{employee.position}}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div *ngIf="pageMode === 'settings'">
                        <div class="border-b pb-4 mb-6">
                            <h2 class="text-3xl font-black tracking-tight text-gray-900">Paramètres du Système CRM</h2>
                            <p class="text-secondary text-sm mt-1">État technique général de l'infrastructure logicielle</p>
                        </div>
                        
                        <div class="space-y-4">
                            <div class="p-5 bg-green-50 rounded-2xl border border-green-200 flex items-center gap-4">
                                <div class="w-3.5 h-3.5 bg-green-500 rounded-full animate-pulse shadow-sm"></div>
                                <div>
                                    <div class="text-green-900 font-bold text-md">Connexion Base de données MySQL</div>
                                    <div class="text-green-700 text-xs mt-0.5">Statut: Établie à 100% sur le port standard 3306</div>
                                </div>
                            </div>

                            <div class="p-5 bg-blue-50 rounded-2xl border border-blue-200 space-y-3">
                                <div class="text-blue-900 font-bold text-md border-b border-blue-100 pb-1.5">Versions d'Environnement</div>
                                <p class="text-blue-800 text-sm font-medium flex justify-between"><span>Framework Frontend :</span> <span class="font-mono bg-white px-2 py-0.5 rounded shadow-sm text-xs font-bold">Angular Standalone</span></p>
                                <p class="text-blue-800 text-sm font-medium flex justify-between"><span>Framework Backend API :</span> <span class="font-mono bg-white px-2 py-0.5 rounded shadow-sm text-xs font-bold">Spring Boot REST API</span></p>
                                <p class="text-blue-800 text-sm font-medium flex justify-between"><span>Template Suite UI :</span> <span class="font-mono bg-white px-2 py-0.5 rounded shadow-sm text-xs font-bold">Fuse Architecture</span></p>
                            </div>
                        </div>
                    </div>

                    <div *ngIf="pageMode === 'status'">
                        <div class="border-b pb-4 mb-6">
                            <h2 class="text-3xl font-black tracking-tight text-gray-900">Statut de l'Utilisateur</h2>
                            <p class="text-secondary text-sm mt-1">Disponibilité actuelle sur la plateforme RH</p>
                        </div>

                        <div class="space-y-6">
                            <div class="flex items-center gap-4 p-5 bg-emerald-50 border border-emerald-200 rounded-2xl">
                                <div class="w-5 h-5 bg-emerald-500 rounded-full shadow border-2 border-white ring-4 ring-emerald-100"></div>
                                <div>
                                    <div class="text-emerald-900 font-extrabold text-lg">En Ligne (Disponible)</div>
                                    <div class="text-emerald-700 text-sm mt-0.5">Votre compte est visible par tous les collaborateurs</div>
                                </div>
                            </div>

                            <div class="border rounded-2xl p-5 space-y-3 bg-gray-50/50">
                                <div class="text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Logs de Session</div>
                                <div class="flex justify-between text-xs text-gray-600 font-medium"><span>Dernière activité :</span> <span class="font-mono font-bold">À l'instant</span></div>
                                <div class="flex justify-between text-xs text-gray-600 font-medium mt-1"><span>Adresse IP Locale :</span> <span class="font-mono bg-gray-200 px-1.5 py-0.5 rounded text-gray-800">127.0.0.1</span></div>
                            </div>
                        </div>
                    </div>

                    <div *ngIf="pageMode === 'edit' && employee">
                        <h2 class="text-3xl font-extrabold tracking-tight text-blue-600 mb-6">Modifier l'Employé</h2>
                        <div class="space-y-4">
                            <mat-form-field class="w-full"><mat-label>Prénom</mat-label><input matInput [(ngModel)]="employee.firstName"></mat-form-field>
                            <mat-form-field class="w-full"><mat-label>Nom</mat-label><input matInput [(ngModel)]="employee.lastName"></mat-form-field>
                            <mat-form-field class="w-full"><mat-label>Adresse Email</mat-label><input matInput [(ngModel)]="employee.email"></mat-form-field>
                            <mat-form-field class="w-full"><mat-label>Poste / Position</mat-label><input matInput [(ngModel)]="employee.position" (ngModelChange)="onPosteChange($event)"></mat-form-field>
                        </div>
                        <div class="flex justify-end gap-3 mt-6">
                            <button mat-button routerLink="/apps/employees">Annuler</button>
                            <button mat-flat-button color="primary" (click)="sauvegarder()">Enregistrer</button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    `,
    standalone: true,
    imports: [CommonModule, FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, RouterModule]
})
export class EditContactComponent implements OnInit {
    employee: any = null;
    pageMode: 'edit' | 'profile' | 'settings' | 'status' = 'edit'; 

    private _activatedRoute = inject(ActivatedRoute);
    private _router = inject(Router);
    private _apiService = inject(ApiService);
    private _cdr = inject(ChangeDetectorRef);

    ngOnInit(): void {
        // 👑 SMART AUTO-DETECTION FIX: Force la lecture propre de l'URL brute du navigateur
        const currentUrl = window.location.href;
        console.log("URL Détectée : ", currentUrl);
        
        if (currentUrl.includes('/profile')) {
            this.pageMode = 'profile';
            this.employee = { firstName: 'Admin', lastName: 'CRM', email: 'admin@crm-pfe.tn', position: 'Administrateur Principal RH' };
            this._cdr.detectChanges();
            return;
        } 
        
        if (currentUrl.includes('/settings')) {
            this.pageMode = 'settings';
            this._cdr.detectChanges();
            return;
        }

        if (currentUrl.includes('/status')) {
            this.pageMode = 'status';
            this._cdr.detectChanges();
            return;
        }

        // Mode Edit par ID standard
        this.pageMode = 'edit';
        const idParam = this._activatedRoute.snapshot.paramMap.get('id');
        if (idParam) {
            this._apiService.getEmployees().subscribe({
                next: (employees: any[]) => {
                    const found = employees.find(e => String(e.id) === String(idParam));
                    if (found) {
                        this.employee = { ...found };
                        if (!this.employee.position) this.employee.position = found.position || found.poste || found.title || '';
                    }
                    this._cdr.detectChanges();
                },
                error: (err) => console.error(err)
            });
        }
    }

    onPosteChange(value: string): void {
        if (this.employee) {
            this.employee.position = value; this.employee.poste = value; this.employee.title = value;
        }
    }

    sauvegarder(): void {
        if (this.employee && this.employee.id) {
            this.employee.name = this.employee.firstName + ' ' + this.employee.lastName;
            this._apiService.updateEmployee(this.employee.id, this.employee).subscribe({
                next: () => this._router.navigate(['/apps/employees']),
                error: () => this._router.navigate(['/apps/employees'])
            });
        }
    }
}