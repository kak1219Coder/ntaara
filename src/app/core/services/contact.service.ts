import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Contact } from '../models';

@Injectable({
    providedIn: 'root'
})
export class ContactService {
    constructor(private apiService: ApiService) { }

    getAll(params?: { unread_only?: boolean }): Observable<Contact[]> {
        return this.apiService.get<Contact[]>('contacts', params);
    }

    getById(id: number): Observable<Contact> {
        return this.apiService.get<Contact>(`contacts/${id}`);
    }

    create(data: { name: string; email: string; subject: string; message: string }): Observable<any> {
        return this.apiService.post('contact', data);
    }

    markAsRead(id: number): Observable<Contact> {
        return this.apiService.put<Contact>(`contacts/${id}`, { is_read: true });
    }

    delete(id: number): Observable<any> {
        return this.apiService.delete(`contacts/${id}`);
    }
}
