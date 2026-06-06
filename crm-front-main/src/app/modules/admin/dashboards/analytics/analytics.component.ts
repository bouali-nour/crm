import { DecimalPipe, CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, ViewEncapsulation, inject } from '@angular/core'; 
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ApexOptions, NgApexchartsModule } from 'ng-apexcharts';
import { ApiService } from 'app/services/api.service'; 
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { RouterModule } from '@angular/router';

@Component({
    selector       : 'analytics',
    templateUrl    : './analytics.component.html',
    encapsulation  : ViewEncapsulation.None,
    standalone     : true,
    imports        : [
        CommonModule,
        MatButtonModule,
        MatIconModule,
        NgApexchartsModule,
        DecimalPipe,
        RouterModule
    ]
})
export class AnalyticsComponent implements OnInit {
    
    // 👑 FIX SUPREME: Déclaration mta3 totalClients dâ5el el structure JSON ndhîfa sans type compiler clash!
    data: any = {
        totalClients  : 0, // <-- Hné raddineha normal variable key value perfectly!
        employeesCount: 0,
        pendingLeaves : 0,
        payrollTotal  : 0,
        financialData : [0, 0, 0, 0, 0, 0, 0],
        categories    : ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul'],
        distribution  : [0, 0, 0, 0],
        distLabels    : ['Ingénieurs', 'RH', 'Commerciaux', 'Designers']
    };

    chartFinancial: ApexOptions = {};
    chartDistribution: ApexOptions = {};

    // 👑 Injections pro
    private _apiService = inject(ApiService);
    private _cdr = inject(ChangeDetectorRef); 

    constructor() {}

    ngOnInit(): void {
        this._loadRealDataFromBackend();
        this.loadTotalClients();
    }

    /**
     * Jîb dynamic count mta3 clients mel backend
     */
    loadTotalClients(): void {
        this._apiService.getClients().subscribe({
            next: (res: any[]) => {
                // 👑 FIX: N-stockou el ra9em dâ5el this.data.totalClients bech el HTML ya9rah perfectly!
                this.data.totalClients = res.length; 
                console.log('Total clients chargé mrigel:', this.data.totalClients);
                this._cdr.markForCheck(); // Force update screen
            },
            error: (err) => console.error('Erreur calculation total clients:', err)
        });
    }

    private _loadRealDataFromBackend(): void {
        // 1. Jib total employés mel base de données
        this._apiService.getEmployees().subscribe({
            next: (employees: any[]) => {
                this.data.employeesCount = employees.length;
                
                // Calcul dynamic des postes
                const ing = employees.filter(e => (e.position || e.poste || '').toLowerCase().includes('ingé')).length;
                const rh = employees.filter(e => (e.position || e.poste || '').toLowerCase().includes('rh')).length;
                const com = employees.filter(e => (e.position || e.poste || '').toLowerCase().includes('commer')).length;
                const des = employees.filter(e => (e.position || e.poste || '').toLowerCase().includes('design')).length;

                this.data.distribution = [ing, rh, com, des];
                
                this._prepareChartData();
                this._cdr.markForCheck(); 
            },
            error: (err) => console.error('Erreur Employees:', err)
        });

        // 2. Jib total des congés en attente
        this._apiService.getLeaveRequests().subscribe({
            next: (leaves: any[]) => {
                this.data.pendingLeaves = leaves.filter(l => (l.status || '').toUpperCase() === 'PENDING').length;
                this._prepareChartData();
                this._cdr.markForCheck();
            },
            error: (err) => console.error('Erreur Leaves:', err)
        });

        // 3. Jib total de la paie pour calculer la Masse Salariale
        this._apiService.getPayrolls().subscribe({
            next: (payrolls: any[]) => {
                this.data.payrollTotal = payrolls.reduce((sum, p) => sum + (p.netSalary || p.salaire || 0), 0);
                
                this.data.financialData = [
                    this.data.payrollTotal * 0.7,
                    this.data.payrollTotal * 0.8,
                    this.data.payrollTotal * 0.85,
                    this.data.payrollTotal * 0.9,
                    this.data.payrollTotal, 
                    0,
                    0
                ];

                this._prepareChartData();
                this._cdr.markForCheck();
            },
            error: (err) => console.error('Erreur Payrolls:', err)
        });
    }

    exportDashboardReport(): void {
        const doc = new jsPDF();
        doc.setFontSize(18);
        doc.text('Rapport Statistique CRM - Mai 2026', 105, 20, { align: 'center' });
        
        autoTable(doc, {
            startY: 30,
            head: [['Indicateur', 'Valeur']],
            body: [
                ['Total Employés', this.data.employeesCount], 
                ['Total Clients CRM', this.data.totalClients], // 👑 Zidnah fil Rapport PDF zâda!
                ['Congés en attente', this.data.pendingLeaves], 
                ['Masse Salariale Totale', this.data.payrollTotal + ' DT'] 
            ],
            theme: 'grid'
        });
        
        doc.save('Rapport_Dashboard_CRM.pdf');
    }

    private _prepareChartData(): void {
        this.chartFinancial = {
            chart: { type: 'area', height: 300, fontFamily: 'inherit', toolbar: { show: false } },
            colors: ['#3B82F6'],
            dataLabels: { enabled: false },
            stroke: { curve: 'smooth', width: 3 },
            series: [{
                name: 'Masse Salariale',
                data: [...this.data.financialData]
            }],
            xaxis: { categories: this.data.categories },
            yaxis: { labels: { formatter: (val) => val + ' DT' } }
        };

        this.chartDistribution = {
            chart: { type: 'pie', height: 300, fontFamily: 'inherit' },
            labels: this.data.distLabels,
            series: [...this.data.distribution],
            colors: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'],
            legend: { position: 'bottom' }
        };
    }
}