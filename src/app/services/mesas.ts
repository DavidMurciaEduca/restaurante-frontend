import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MesasService {

  apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getMesasPorZona(id: number) {

    return this.http.get(
      `${this.apiUrl}/mesas/zona/${id}`
    );

  }

}