import { Injectable, inject } from '@angular/core';
import { ApiService } from 'app/services/api.service';
import { BehaviorSubject, Observable, tap } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class ContactsService {
    private _apiService = inject(ApiService);
    
    private _contacts = new BehaviorSubject<any[]>([]);
    private _contact = new BehaviorSubject<any>(null);

    get contacts$(): Observable<any[]> {
        return this._contacts.asObservable();
    }

    get contact$(): Observable<any> {
        return this._contact.asObservable();
    }

    // 1. GET ALL CONTACTS FROM BACKEND
    getContacts(): Observable<any[]> {
        return this._apiService.getContacts().pipe(
            tap((contacts) => {
                this._contacts.next(contacts);
            })
        );
    }

    // 2. GET CONTACT BY ID FOR DETAILS DRAWER
    getContactById(id: number): Observable<any> {
        return this._apiService.getContacts().pipe(
            tap((contacts) => {
                const contact = contacts.find(c => c.id === id);
                this._contact.next(contact);
            })
        );
    }

    // 3. UPDATE CONTACT REAL
    updateContact(id: number, contact: any): Observable<any> {
        return this._apiService.updateContact(id, contact).pipe(
            tap((updatedContact) => {
                this._contact.next(updatedContact);
                this.getContacts().subscribe(); // Force reload list
            })
        );
    }
    // 👈 RE-ADD FOR FUSE ROUTING COMPLIANCE
    getTags(): Observable<any[]> {
        const mockTags = [{ id: '1', title: 'Partner' }, { id: '2', title: 'VIP' }];
        return new BehaviorSubject<any[]>(mockTags).asObservable();
    }

    getCountries(): Observable<any[]> {
        const mockCountries = [{ id: 'TN', name: 'Tunisie' }, { id: 'FR', name: 'France' }];
        return new BehaviorSubject<any[]>(mockCountries).asObservable();
    }
}