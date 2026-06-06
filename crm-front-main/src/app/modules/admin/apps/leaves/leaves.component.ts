import { Component, OnInit, ViewEncapsulation, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input'; 
import { RouterModule } from '@angular/router';
import { ApiService } from 'app/services/api.service'; 

@Component({
    selector: 'leaves',
    standalone: true,
    imports: [
        CommonModule, 
        FormsModule,
        MatButtonModule, 
        MatIconModule, 
        MatTableModule, 
        MatSelectModule, 
        MatFormFieldModule, 
        MatInputModule,      
        RouterModule
    ],
    templateUrl: './leaves.component.html',
    encapsulation: ViewEncapsulation.None
})
export class LeavesComponent implements OnInit {
    
    demandes: any[] = [];
    isFormVisible = false;
    newLeave = { name: '', type: 'Annuel', debut: '', fin: '', duree: 0 };

    private _apiService = inject(ApiService);

    constructor() {}

    ngOnInit(): void {
        this.loadRealLeaves(); 
    }

    /**
     * 1. Jîb les congés real mel Java Spring Boot
     */
    loadRealLeaves(): void {
        this._apiService.getLeaveRequests().subscribe({
            next: (data: any[]) => {
                this.demandes = data.map(leave => {
                    // Fix Supreme pour l'affichage du nom
                    let displayName = 'Employé CRM';
                    if (leave.employee && (leave.employee.firstName || leave.employee.lastName)) {
                        displayName = (leave.employee.firstName || '') + ' ' + (leave.employee.lastName || '');
                    } else if (leave.employeeName) {
                        displayName = leave.employeeName;
                    }

                    return {
                        id: leave.id,
                        name: displayName,
                        type: leave.type || 'Annuel',
                        debut: leave.startDate || leave.debut,
                        fin: leave.endDate || leave.fin,
                        duree: leave.duration || leave.duree || 0,
                        status: leave.status === 'APPROVED' ? 'Validé' : (leave.status === 'REJECTED' || leave.status === 'REFUSÉ' ? 'Refusé' : 'En attente')
                    };
                });
            },
            error: (err: any) => console.error('Erreur loading real leaves:', err)
        });
    }

    /**
     * 2. Update status dynamically west el MySQL Base de données!
     */
    updateStatus(id: number, newStatus: string): void {
        // CORRECTION: Matching strict avec les enums Java APPROVED / REJECTED
        const javaStatus = newStatus === 'Validé' ? 'APPROVED' : 'REJECTED';

        this._apiService.updateLeaveStatus(id, javaStatus).subscribe({
            next: () => {
                console.log(`Status du congé ${id} baddalnah mrigel to ${javaStatus}!`);
                this.loadRealLeaves(); // Recharger la liste toul dynamically!
            },
            error: (err: any) => console.error('Erreur update status conge:', err)
        });
    }

    /**
     * 3. Enregistrer request jdidia mta3 congé real fil base
     */
    submitRequest(): void {
        if (this.newLeave.name) {
            const leaveRequestPayload = {
                employeeName: this.newLeave.name,
                type: this.newLeave.type,
                startDate: this.newLeave.debut,
                endDate: this.newLeave.fin,
                duration: this.newLeave.duree,
                status: 'PENDING' 
            };

            this._apiService.createLeaveRequest(leaveRequestPayload).subscribe({
                next: () => {
                    this.loadRealLeaves(); 
                    this.isFormVisible = false;
                    this.newLeave = { name: '', type: 'Annuel', debut: '', fin: '', duree: 0 };
                },
                error: (err: any) => console.error('Erreur creation conge Request:', err)
            });
        }
    }
}