import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'})
export class DashboardService {

  private baseUrl = 'http://localhost:8081/api/employees';// thabet fil port mta3 backend mte3ek

  constructor(private http: HttpClient) { }

  // Hédhi el méthode li bch t-rajjalek el ra9em s7îh dynamically
  getTotalEmployees(): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/count`);
  }
}