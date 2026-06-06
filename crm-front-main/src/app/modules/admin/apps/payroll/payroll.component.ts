import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { RouterModule } from '@angular/router';
import { ApiService } from 'app/services/api.service'; 

@Component({
    selector: 'payroll',
    standalone: true,
    imports: [
        CommonModule,
        MatButtonModule,
        MatIconModule,
        MatTableModule,
        RouterModule,
        DecimalPipe
    ],
    templateUrl: './payroll.component.html'
})
export class PayrollComponent implements OnInit {

    payrolls: any[] = [];
    totalMasseSalariale: number = 0;

    private _apiService = inject(ApiService);

    constructor() {}

    ngOnInit(): void {
        this.loadRealPayrolls();
    }

    loadRealPayrolls(): void {
        this._apiService.getPayrolls().subscribe({
            next: (data: any[]) => {
                this.payrolls = data.map(p => ({
                    id: p.id,
                    employeeName: p.employee ? (p.employee.firstName + ' ' + p.employee.lastName) : (p.employeeName || 'Employé CRM'),
                    matricule: p.matricule || 'MAT-00' + p.id,
                    netSalary: p.netSalary || p.salary || 0,
                    month: p.month || 'Mai 2026',
                    status: p.status || 'Versé'
                }));

                this.totalMasseSalariale = this.payrolls.reduce((sum, p) => sum + p.netSalary, 0);
            },
            error: (err: any) => console.error('Erreur loading real payrolls:', err)
        });
    }

    // El fonction rjâat west el class parfait hne!
    generatePDF(payroll: any): void {
        const printWindow = window.open('', '_blank');
        if (printWindow) {
            printWindow.document.write(`
                <html>
                <head>
                    <title>Bulletin de Paie - ${payroll.employeeName}</title>
                    <style>
                        body { font-family: Arial, sans-serif; padding: 40px; color: #333; }
                        .header { text-align: center; border-bottom: 2px solid #2563eb; padding-bottom: 20px; }
                        .title { font-size: 24px; font-weight: bold; color: #2563eb; }
                        .details { margin-top: 30px; line-height: 2; font-size: 16px; }
                        .table-paie { margin-top: 40px; border-collapse: collapse; width: 100%; }
                        .table-paie th, .table-paie td { border: 1px solid #ddd; padding: 12px; text-align: left; }
                        .table-paie th { background-color: #f3f4f6; }
                        .footer { margin-top: 50px; text-align: right; font-size: 14px; font-style: italic; }
                    </style>
                </head>
                <body>
                    <div class="header">
                        <div class="title">BULLETIN DE PAIE ORIGINEL</div>
                        <div>Application CRM - Entreprise Tunisienne</div>
                    </div>
                    <div class="details">
                        <p><strong>Nom & Prénom de l'employé:</strong> ${payroll.employeeName}</p>
                        <p><strong>Matricule / Identifiant:</strong> ${payroll.matricule}</p>
                        <p><strong>Période de la paie:</strong> ${payroll.month}</p>
                    </div>
                    <table class="table-paie">
                        <thead>
                            <tr>
                                <th>Désignation</th>
                                <th>Montant (DT)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Salaire de Base Brut</td>
                                <td>${(payroll.netSalary * 1.2).toFixed(2)} DT</td>
                            </tr>
                            <tr>
                                <td>Cotisations & Taxes (CNSS...)</td>
                                <td>${(payroll.netSalary * 0.2).toFixed(2)} DT</td>
                            </tr>
                            <tr style="font-weight: bold; background-color: #eff6ff;">
                                <td style="color: #1d4ed8;">Net à Payer (Versé fil Base)</td>
                                <td style="color: #1d4ed8;">${payroll.netSalary} DT</td>
                            </tr>
                        </tbody>
                    </table>
                    <div class="footer">
                        <p>Document généré dynamically depuis la Base de données MySQL le: ${new Date().toLocaleDateString()}</p>
                        <p>Signature et Cachet RH</p>
                    </div>
                    <script>
                        window.onload = function() { window.print(); window.close(); }
                    </script>
                </body>
                </html>
            `);
            printWindow.document.close();
        }
    }
}