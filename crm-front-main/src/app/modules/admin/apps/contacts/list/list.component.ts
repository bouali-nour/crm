import { AsyncPipe, DOCUMENT, I18nPluralPipe, NgClass, CommonModule } from '@angular/common';
import {
    AfterViewInit,
    Component,
    Inject,
    OnDestroy,
    OnInit,
    ViewChild,
    ViewEncapsulation,
    inject,
    ChangeDetectorRef
} from '@angular/core';
import {
    FormsModule,
    ReactiveFormsModule,
    UntypedFormControl,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field'; 
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSidenavModule } from '@angular/material/sidenav';
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from '@angular/router';
import { FuseMediaWatcherService } from '@fuse/services/media-watcher';
import { ApiService } from 'app/services/api.service'; 
import { BehaviorSubject, Observable, Subject, takeUntil } from 'rxjs';

@Component({
    selector: 'contacts-list',
    templateUrl: './list.component.html', // 👑 Utilise ton fichier list.html propre
    encapsulation: ViewEncapsulation.None,
    // 👑 RE-MAPPING CRUCIAL: Changé en Default pour forcer l'affichage immédiat du tableau !
    standalone: true,
    imports: [
        CommonModule,
        MatSidenavModule,
        RouterOutlet,
        MatFormFieldModule, 
        MatIconModule,
        MatInputModule,
        FormsModule,
        ReactiveFormsModule,
        MatButtonModule,
        NgClass,
        RouterLink,
        AsyncPipe,
        I18nPluralPipe,
    ],
})
export class ContactsListComponent implements OnInit, AfterViewInit, OnDestroy { 
    @ViewChild('matDrawer', { static: true }) matDrawer: any;

    private _contactsSubject = new BehaviorSubject<any[]>([]);
    contacts$: Observable<any[]> = this._contactsSubject.asObservable();

    contactsCount: number = 0;
    drawerMode: 'side' | 'over' = 'side';
    searchInputControl: UntypedFormControl = new UntypedFormControl(); 
    selectedContact: any = null;
    private _unsubscribeAll: Subject<any> = new Subject<any>();

    private _apiService = inject(ApiService);
    private _changeDetectorRef = inject(ChangeDetectorRef);

    constructor(
        private _activatedRoute: ActivatedRoute,
        @Inject(DOCUMENT) private _document: any,
        private _router: Router,
        private _fuseMediaWatcherService: FuseMediaWatcherService
    ) {}

    ngOnInit(): void {
        this.loadRealEmployees();

        this._fuseMediaWatcherService.onMediaChange$
            .pipe(takeUntil(this._unsubscribeAll))
            .subscribe(({ matchingAliases }) => {
                this.drawerMode = matchingAliases.includes('lg') ? 'side' : 'over';
                this._changeDetectorRef.detectChanges(); // 👑 Force le rafraîchissement
            });
    }

loadRealEmployees(): void {
    this._apiService.getEmployees().pipe(takeUntil(this._unsubscribeAll)).subscribe({
        next: (data: any[]) => {
            const formatted = data.map(emp => ({
                id: emp.id,
                name: (emp.firstName || '') + ' ' + (emp.lastName || ''), 
                matricule: emp.matricule || 'MAT-00' + emp.id,
                cnss: emp.cnss || '452178-96',
                
                // 👑 CORRECTION SUPREME MAP: Ya9ra el structural fields l-koll dynamic mta3 el poste
                // 👑 BYPASS AUTO-DETECTION: Ya9ra ay variable fiha re7et el poste mel backend
title: emp.position || emp.poste || emp.title || emp.post || emp.fonction || emp.jobTitle || emp.role || 'Ingénieur',
                
                status: emp.status || 'Actif',
                avatar: emp.avatar || null,
                emails: [{ email: emp.email || 'coordination@crm.tn' }]
            }));

            this.contactsCount = formatted.length;
            this._contactsSubject.next(formatted);
            this._changeDetectorRef.detectChanges(); // Force refresh directly
        },
        error: (err) => {
            console.error('Erreur loading real employees:', err);
        }
    });
}

    ngAfterViewInit(): void {
        if (this.matDrawer) {
            this.matDrawer.openedChange
                .pipe(takeUntil(this._unsubscribeAll))
                .subscribe((opened: any) => {
                    if (!opened) {
                        this.selectedContact = null;
                        this._changeDetectorRef.detectChanges();
                    }
                });
        }
    }

    ngOnDestroy(): void {
        this._unsubscribeAll.next(null);
        this._unsubscribeAll.complete();
    }

    addRealEmployee(): void {
        const nextId = this.contactsCount + 1;
        const newEmployeePayload = {
            firstName: 'Nouveau',
            lastName: 'Employé ' + nextId,
            email: 'new.emp' + nextId + '@crm.tn',
            matricule: 'MAT-00' + nextId,
            cnss: '452178-96',
            salary: 1200,
            salaire: 1200,
            netSalary: 1200,
            baseSalary: 1200,
            position: 'Ingénieur Logiciel',
            status: 'Actif'
        };

        this._apiService.createEmployee(newEmployeePayload).subscribe({
            next: () => {
                this.loadRealEmployees(); 
            },
            error: (err) => console.error('Erreur creation employé:', err)
        });
    }

    deleteRealEmployee(id: number): void {
        if (confirm("Êtes-vous sûre de vouloir supprimer cet employé ?")) {
            this._apiService.deleteEmployee(id).subscribe({
                next: () => {
                    this.loadRealEmployees();
                },
                error: (err) => console.error('Erreur suppression employé:', err)
            });
        }
    }
}