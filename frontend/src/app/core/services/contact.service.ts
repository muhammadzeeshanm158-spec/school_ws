import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ContactPayload, ContactResponse } from '../models/contact.model';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private http = inject(HttpClient);
  private apiUrl = (environment as { apiUrl: string }).apiUrl;

  // Token ke saath header bhejo - Admin ke liye
  private getHeaders() {
    const token = localStorage.getItem('admin_token');
    return { headers: { Authorization: `Bearer ${token}` } };
  }

  // Contact form submit karo - Public, login nahi chahiye
  submit(payload: ContactPayload): Observable<ContactResponse> {
    return this.http.post<ContactResponse>(`${this.apiUrl}/contacts`, payload);
  }

  // Admin Panel ke liye - saare messages lao
  getAll(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/contacts`, this.getHeaders());
  }

  // Admin Panel - Edit karo
  update(id: number, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/contacts/${id}`, data, this.getHeaders());
  }

  // Admin Panel - Delete karo
  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/contacts/${id}`, this.getHeaders());
  }
}