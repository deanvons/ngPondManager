import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_URL_ROOT } from '../api/urls';
import { Duck } from '../models/Duck';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DuckService {
  private readonly _httpClient: HttpClient;

  constructor(httpClient: HttpClient) {
    this._httpClient = httpClient;
  }

  public getDucks() :Observable<Duck[]>{
    return this._httpClient
      .get<Duck[]>(`${API_URL_ROOT}/ducks`)
      
  }

    public getDuck(duckId:number) :Observable<Duck>{
    return this._httpClient
      .get<Duck>(`${API_URL_ROOT}/ducks/${duckId}`)
      
  }
}
