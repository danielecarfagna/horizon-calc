import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) { }

  registrati(dati: any) {
    return this.http.post(`${this.apiUrl}/register`, dati);
  }

  login(dati: any) {
    return this.http.post(`${this.apiUrl}/login`, dati);
  }
}