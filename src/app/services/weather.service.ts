import { Injectable } from '@angular/core';
import { WeatherReport } from '../models/WeatherReport';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  constructor() {}

  private sampleWeatherReport: WeatherReport = {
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
    touched:false
  };

  get weatherReport() {
    return this.sampleWeatherReport;
  }
  set weatherReport(value: WeatherReport) {
    this.sampleWeatherReport = value;
  }























}
