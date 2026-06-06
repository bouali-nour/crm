import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private apiUrl = 'http://localhost:8081/api'; 

  constructor(private http: HttpClient) {}

  // 1. Pour récupérer les employés
  getEmployees(): Observable<any> {
    return this.http.get(`${this.apiUrl}/employees`);
  }

// 1. GET ALL CONTACTS
getContacts(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/contacts`);
}

// 2. CREATE CONTACT
createContact(contact: any): Observable<any> {
   return this.http.post(this.apiUrl + '/contacts', contact);
}

// 3. UPDATE CONTACT
updateContact(id: number, contact: any): Observable<any> {
   return this.http.put(this.apiUrl + '/contacts/' + id, contact);
}

// 4. DELETE CONTACT
deleteContact(id: number): Observable<any> {
   return this.http.delete(this.apiUrl + '/contacts/' + id);}
// Pour créer un nouvel employé fil base de données MySQL
  createEmployee(payload: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/employees`, payload);
  }
  // 2. Pour récupérer les demandes de congés (Leave Requests)
  getLeaveRequests(): Observable<any> {
    return this.http.get(`${this.apiUrl}/leaves`);
  }

  // 3. Pour mettre à jour le statut d'un congé (APPROVED / REJECTED)
  updateLeaveStatus(id: number, status: string): Observable<any> {
    // I-3ayet l-el PUT API mta3 Java (مثلاً: /api/leaves/5/status?status=APPROVED)
    return this.http.put(`${this.apiUrl}/leaves/${id}/status`, {}, { params: { status } });
  }

  // 4. Pour créer une nouvelle demande de congé
  createLeaveRequest(payload: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/leaves`, payload);
  }

  // 5. Pour récupérer les fiches de paie (Payrolls)
  getPayrolls(): Observable<any> {
    return this.http.get(`${this.apiUrl}/payrolls`);
  }
  // 1. Pour modifier un employé (Update) fil base de données
  updateEmployee(id: number, payload: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/employees/${id}`, payload);
  }

  // 2. Pour supprimer un employé (Delete) mel base de données
  deleteEmployee(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/employees/${id}`);
  }
  // 1. Jîb les clients
getClients(): Observable<any[]> {
    return this.http.get<any[]>('http://localhost:8081/api/clients');
}

// 2. Enregistrer client jdid
createClient(client: any): Observable<any> {
    return this.http.post<any>('http://localhost:8081/api/clients', client);
}

// 3. Supprimer client
deleteClient(id: number): Observable<any> {
    return this.http.delete<any>(`http://localhost:8081/api/clients/${id}`);
}
}