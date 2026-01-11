import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Project } from '../models';

@Injectable({
    providedIn: 'root'
})
export class ProjectService {
    constructor(private apiService: ApiService) { }

    getAll(params?: { active_only?: boolean; technology?: string; search?: string }): Observable<Project[]> {
        return this.apiService.get<Project[]>('projects', params);
    }

    getById(id: number): Observable<Project> {
        return this.apiService.get<Project>(`projects/${id}`);
    }

    create(data: Partial<Project> | FormData): Observable<Project> {
        if (data instanceof FormData) {
            return this.apiService.upload<Project>('projects', data);
        }
        return this.apiService.post<Project>('projects', data);
    }

    update(id: number, data: Partial<Project> | FormData): Observable<Project> {
        if (data instanceof FormData) {
            return this.apiService.upload<Project>(`projects/${id}`, data);
        }
        return this.apiService.put<Project>(`projects/${id}`, data);
    }

    delete(id: number): Observable<any> {
        return this.apiService.delete(`projects/${id}`);
    }
}
