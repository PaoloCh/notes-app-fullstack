import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthRequest, AuthResponse, SaveNoteRequest, NoteResponse } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private apiUrl = 'http://localhost:5294/api'; 

  private httpOptions = { withCredentials: true };

  constructor(private http: HttpClient) {}

  login(data: AuthRequest): Observable<AuthResponse> { 
    return this.http.post<AuthResponse>(`${this.apiUrl}/auth/login`, data, this.httpOptions); 
  }

  logout(): Observable<any> { 
    return this.http.post(`${this.apiUrl}/auth/logout`, {}, this.httpOptions); 
  }

  register(data: AuthRequest): Observable<any> { 
    return this.http.post(`${this.apiUrl}/auth/register`, data, this.httpOptions); 
  }

  checkSessionStatus(): Observable<any> { 
    return this.http.get(`${this.apiUrl}/auth/check`, this.httpOptions);
  }

  getNotes(): Observable<NoteResponse[]> { 
    return this.http.get<NoteResponse[]>(`${this.apiUrl}/notes`, this.httpOptions); 
  }

  createNote(note: SaveNoteRequest): Observable<NoteResponse> { 
    return this.http.post<NoteResponse>(`${this.apiUrl}/notes`, note, this.httpOptions); 
  }

  updateNote(id: number, note: SaveNoteRequest): Observable<any> { 
    return this.http.put(`${this.apiUrl}/notes/${id}`, note, this.httpOptions); 
  }

  deleteNote(id: number): Observable<any> { 
    return this.http.delete(`${this.apiUrl}/notes/${id}`, this.httpOptions); 
  }
}