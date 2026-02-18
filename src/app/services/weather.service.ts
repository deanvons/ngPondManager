import { Injectable } from '@angular/core';
import { WeatherReport } from '../models/WeatherReport';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  constructor() {}

  private _weatherReport  = new BehaviorSubject<WeatherReport>({
    location: 'Oslo',
    timestamp: new Date(),

    temperature: {
      current: 6,
      feelsLike: 3,
      min: 2,
      max: 8,
      unit: 'C',
    },

    conditions: {
      summary: 'Cloudy',
      description: 'Overcast clouds with light wind',
      icon: 'cloudy',
    },

    wind: {
      speed: 18,
      direction: 'NW',
    },

    humidity: 72,
    pressure: 1012,
    touched: false,
  });

  public weatherReport$ = this._weatherReport.asObservable();

  
}
