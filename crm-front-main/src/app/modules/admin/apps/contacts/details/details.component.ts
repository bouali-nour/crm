import { AsyncPipe, CommonModule, NgClass } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, ViewEncapsulation, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ApiService } from 'app/services/api.service';
import { Subject, takeUntil } from 'rxjs';
import { ContactsListComponent } from '../list/list.component';

@Component({
    selector: 'contacts-details',
    templateUrl: './details.component.html',
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        CommonModule,
        MatButtonModule,
        MatIconModule,
        MatSidenavModule,
        RouterLink,
        AsyncPipe,
        NgClass
    ],
})
export class ContactsDetailsComponent implements OnInit, OnDestroy {
    private _activatedRoute = inject(ActivatedRoute);
    private _changeDetectorRef = inject(ChangeDetectorRef);
    private _router = inject(Router);
    private _apiService = inject(ApiService);
    private _contactsListComponent = inject(ContactsListComponent);

    contact: any = null;
    private _unsubscribeAll: Subject<any> = new Subject<any>();

    ngOnInit(): void {
        // Open drawer in parent layout
        this._contactsListComponent.matDrawer.open();

        // Track ID param changes dynamically
        this._activatedRoute.params
            .pipe(takeUntil(this._unsubscribeAll))
            .subscribe((params) => {
                const id = Number(params['id']);
                if (id) {
                    this.loadEmployeeDetails(id);
                }
            });
    }

    loadEmployeeDetails(id: number): void {
        this._apiService.getEmployees().pipe(takeUntil(this._unsubscribeAll)).subscribe({
            next: (employees: any[]) => {
                const emp = employees.find(e => e.id === id);
                if (emp) {
                    // Map Spring Boot model to dynamic layout views
                    this.contact = {
                        id: emp.id,
                        name: emp.firstName + ' ' + emp.lastName,
                        firstName: emp.firstName,
                        lastName: emp.lastName,
                        title: emp.position || 'Ingénieur Logiciel',
                        matricule: emp.matricule || 'MAT-00' + emp.id,
                        cnss: emp.cnss || '452178-96',
                        status: emp.status || 'Actif',
                        avatar: emp.avatar || null,
                        emails: [{ email: emp.email || 'coordination@crm.tn' }],
                        salary: emp.salary || 1200
                    };
                }
                this._changeDetectorRef.markForCheck();
            },
            error: (err) => console.error('Error loading emp details:', err)
        });
    }

    closeDrawer(): void {
        this._router.navigate(['../'], { relativeTo: this._activatedRoute });
    }

    ngOnDestroy(): void {
        this._unsubscribeAll.next(null);
        this._unsubscribeAll.complete();
    }
}