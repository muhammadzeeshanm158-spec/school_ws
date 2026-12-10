import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AdmissionService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/api/admissions';

  private getHeaders() {
    const token = localStorage.getItem('admin_token') || '';
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    });
  }

  getAll(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl, { headers: this.getHeaders() });
  }

  // ===== YE WALA MISSING THA - Isi ki wajah se error aa raha tha =====
  // Public form isi ko bulata hai
  submit(data: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, data);
  }

  // Agar kahin create() use ho raha ho to wo bhi chalega
  create(data: any): Observable<any> {
    return this.submit(data);
  }

  update(id: number, data: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, data, {
      headers: this.getHeaders(),
    });
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, {
      headers: this.getHeaders(),
    });
  }

  // ===== GR Number se student nikalo - Fees Card ke liye =====
  getByGr(grNumber: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/gr/${grNumber}`, {
      headers: this.getHeaders(),
    });
  }
}