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
import { ApiService } from 'app/services/api.service'; // Thabbet perfectly fil path mta3 ApiService mte3ek

@Component({
    selector: 'clients',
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
    templateUrl: './clients.component.html',
    encapsulation: ViewEncapsulation.None
})
export class ClientsComponent implements OnInit {
    
    clients: any[] = [];
    isFormVisible = false;
    
    // Structure mta3 client jdid matching m3a MySQL database attributes
    newClient = { companyName: '', contactName: '', email: '', phone: '', status: 'PROSPECT' };

    private _apiService = inject(ApiService);

    constructor() {}

    ngOnInit(): void {
        this.loadClients(); 
    }

    /**
     * 1. Jîb les clients mel Backend Java Spring Boot
     */
    loadClients(): void {
        this._apiService.getClients().subscribe({
            next: (data: any[]) => {
                this.clients = data;
            },
            error: (err: any) => console.error('Erreur loading clients:', err)
        });
    }

    /**
     * 2. Enregistrer client jdid fil base
     */
    submitClient(): void {
        if (this.newClient.companyName && this.newClient.contactName) {
            this._apiService.createClient(this.newClient).subscribe({
                next: () => {
                    this.loadClients(); // Recharger la liste dynamically
                    this.isFormVisible = false; // Fermer le formulaire
                    this.newClient = { companyName: '', contactName: '', email: '', phone: '', status: 'PROSPECT' }; // Reset form
                },
                error: (err: any) => console.error('Erreur lors du creation du client:', err)
            });
        }
    }

    /**
     * 3. Supprimer client completely
     */
    removeClient(id: number): void {
        if(confirm('T7ebb tfassa5 el client hatha completely?')) {
            this._apiService.deleteClient(id).subscribe({
                next: () => {
                    this.loadClients(); // Recharger la liste dynamically
                    console.log(`Client ${id} supprimé mrigel!`);
                },
                error: (err: any) => console.error('Erreur suppression client:', err)
            });
        }
    }
}