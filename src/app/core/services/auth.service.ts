import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { ApiService } from './api.service';
import { AuthResponse, User } from '../models';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private currentUserSubject = new BehaviorSubject<User | null>(null);
    public currentUser$ = this.currentUserSubject.asObservable();
    private tokenKey = 'auth_token';

    constructor(
        private apiService: ApiService,
        private router: Router
    ) {
        // Check if user is already logged in
        const token = this.getToken();
        if (token) {
            this.loadCurrentUser();
        }
    }

    register(name: string, email: string, password: string, password_confirmation: string): Observable<AuthResponse> {
        return this.apiService.post<AuthResponse>('auth/register', {
            name,
            email,
            password,
            password_confirmation
        }).pipe(
            tap(response => this.handleAuthResponse(response))
        );
    }

    login(email: string, password: string): Observable<AuthResponse> {
        return this.apiService.post<AuthResponse>('auth/login', { email, password }).pipe(
            tap(response => this.handleAuthResponse(response))
        );
    }

    logout(): Observable<any> {
        return this.apiService.post('auth/logout', {}).pipe(
            tap(() => {
                this.clearAuth();
                this.router.navigate(['/admin/login']);
            })
        );
    }

    changePassword(current_password: string, new_password: string, new_password_confirmation: string): Observable<any> {
        return this.apiService.post('auth/change-password', {
            current_password,
            new_password,
            new_password_confirmation
        });
    }

    private loadCurrentUser(): void {
        this.apiService.get<User>('auth/me').subscribe({
            next: (user) => this.currentUserSubject.next(user),
            error: () => this.clearAuth()
        });
    }

    private handleAuthResponse(response: AuthResponse): void {
        this.setToken(response.token);
        this.currentUserSubject.next(response.user);
    }

    private clearAuth(): void {
        localStorage.removeItem(this.tokenKey);
        this.currentUserSubject.next(null);
    }

    setToken(token: string): void {
        localStorage.setItem(this.tokenKey, token);
    }

    getToken(): string | null {
        return localStorage.getItem(this.tokenKey);
    }

    isAuthenticated(): boolean {
        return !!this.getToken();
    }

    getCurrentUser(): User | null {
        return this.currentUserSubject.value;
    }
}
