import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Service } from '../models';

@Injectable({
    providedIn: 'root'
})
export class ServiceService {
    constructor(private apiService: ApiService) { }

    getAll(params?: { active_only?: boolean }): Observable<Service[]> {
        return this.apiService.get<Service[]>('services', params);
    }

    getById(id: number): Observable<Service> {
        return this.apiService.get<Service>(`services/${id}`);
    }

    create(data: Partial<Service>): Observable<Service> {
        return this.apiService.post<Service>('services', data);
    }

    update(id: number, data: Partial<Service>): Observable<Service> {
        return this.apiService.put<Service>(`services/${id}`, data);
    }

    delete(id: number): Observable<any> {
        return this.apiService.delete(`services/${id}`);
    }
}
