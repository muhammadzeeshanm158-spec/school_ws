import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private apiUrl = (environment as any).apiUrl;

  isLoggedIn = signal(!!localStorage.getItem('admin_token'));

  login(username: string, password: string) {
    return this.http.post<any>(`${this.apiUrl}/admin/login`, { username, password });
  }

  saveToken(token: string) {
    localStorage.setItem('admin_token', token);
    this.isLoggedIn.set(true);
  }

  logout() {
    localStorage.removeItem('admin_token');
    this.isLoggedIn.set(false);
    this.router.navigate(['/admin-login']);
  }

  getToken() {
    return localStorage.getItem('admin_token');
  }
}