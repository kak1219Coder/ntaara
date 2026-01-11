import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Skill } from '../models';

@Injectable({
    providedIn: 'root'
})
export class SkillService {
    constructor(private apiService: ApiService) { }

    getAll(params?: { active_only?: boolean; category?: string }): Observable<Skill[]> {
        return this.apiService.get<Skill[]>('skills', params);
    }

    getById(id: number): Observable<Skill> {
        return this.apiService.get<Skill>(`skills/${id}`);
    }

    create(data: Partial<Skill>): Observable<Skill> {
        return this.apiService.post<Skill>('skills', data);
    }

    update(id: number, data: Partial<Skill>): Observable<Skill> {
        return this.apiService.put<Skill>(`skills/${id}`, data);
    }

    delete(id: number): Observable<any> {
        return this.apiService.delete(`skills/${id}`);
    }
}
