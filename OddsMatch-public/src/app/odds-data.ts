import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Race } from './home-list/home-list';

@Injectable({
  providedIn: 'root',
})
export class OddsDataService {

  private apiBaseUrl = '/api';

  constructor(private http: HttpClient) {}

  public getRaces(): Promise<Race[]> {
    const url = `${this.apiBaseUrl}/races`;
    return firstValueFrom(this.http.get<Race[]>(url))
      .catch(this.handleError);
  }

  private handleError(error: any): Promise<any> {
    console.error('Something has gone wrong', error);
    return Promise.reject(error.message || error);
  }
}
