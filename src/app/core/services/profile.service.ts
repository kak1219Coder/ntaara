import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Profile } from '../models';

@Injectable({
    providedIn: 'root'
})
export class ProfileService {
    constructor(private apiService: ApiService) { }

    get(): Observable<Profile> {
        return this.apiService.get<Profile>('profile');
    }

    getById(id: number): Observable<Profile> {
        return this.apiService.get<Profile>(`profile/${id}`);
    }

    create(data: Partial<Profile> | FormData): Observable<Profile> {
        if (data instanceof FormData) {
            return this.apiService.upload<Profile>('profile', data);
        }
        return this.apiService.post<Profile>('profile', data);
    }

    update(id: number, data: Partial<Profile> | FormData): Observable<Profile> {
        if (data instanceof FormData) {
            return this.apiService.upload<Profile>(`profile/${id}`, data);
        }
        return this.apiService.put<Profile>(`profile/${id}`, data);
    }

    delete(id: number): Observable<any> {
        return this.apiService.delete(`profile/${id}`);
    }
}
