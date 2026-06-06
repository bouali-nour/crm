import { Component, OnInit, ViewEncapsulation, Injectable } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Observable } from 'rxjs';

// 1. El Service m-guedda hné direct bech n-na77ou l-mouchkel mta3 el path completely!
@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private baseUrl = 'http://localhost:8080/api/employees'; 
  constructor(private http: HttpClient) { }
  
  getTotalEmployees(): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/count`);
  }
}

@Component({
    selector: 'landing-home',
    templateUrl: './home.component.html',
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [MatButtonModule, RouterLink, MatIconModule, CommonModule, HttpClientModule],
})
export class LandingHomeComponent implements OnInit { 
    
    totalEmployees: number = 0;

    constructor(private dashboardService: DashboardService) {}

    ngOnInit(): void {
        this.loadTotalEmployees(); 
    }

    loadTotalEmployees(): void {
        this.dashboardService.getTotalEmployees().subscribe({
            next: (res: number) => {
                this.totalEmployees = res; 
            },
            error: (err: any) => { 
                console.error('Ghalta fil-chargement mta3 el dynamic total:', err);
            }
        });
    }
}