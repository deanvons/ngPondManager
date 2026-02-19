import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_URL_ROOT } from '../api/urls';
import { Duck } from '../models/Duck';
import { Observable, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DuckService {
  private readonly _httpClient: HttpClient;

  constructor(httpClient: HttpClient) {
    this._httpClient = httpClient;
  }

  public getDucks(): Observable<Duck[]> {
    return this._httpClient.get<Duck[]>(`${API_URL_ROOT}/ducks`);
  }

  public getDuck(duckId: number): Observable<Duck> {
    return this._httpClient.get<Duck>(`${API_URL_ROOT}/ducks/${duckId}`);
  }

  public registerDuck(newDuck: Duck) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'x-api-key': 'secret'
    });

    return this._httpClient.post(`${API_URL_ROOT}/ducks`, newDuck, { headers });
  }

  showSampleJokeThenCoffee(): void {
    this._httpClient
      .get<any>('https://v2.jokeapi.dev/joke/Any?idRange=1-6')
      .pipe(
        // get some data from a request then use it for another request
        // the subscriber just works with the final observable
        // switch to another observable -> switchMap()
        switchMap((jokeData: any) => {
          return this._httpClient.get(
            'https://island-survival-kit-builder.onrender.com/coffee/' +
              jokeData.id,
          );
        }),
      )
      .subscribe({
        next: (data: any) => {
          console.log(data);
        },
      });
  }
}
