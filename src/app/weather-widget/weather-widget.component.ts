import { Component, OnInit } from '@angular/core';
import { WeatherService } from '../services/weather.service';
import { WeatherReport } from '../models/WeatherReport';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-weather-widget',
  imports: [CommonModule],
  templateUrl: './weather-widget.component.html',
  styleUrl: './weather-widget.component.css',
})
export class WeatherWidgetComponent {

  public report$!: Observable<WeatherReport>;

  constructor(private readonly weatherService: WeatherService) {
    this.report$ = this.weatherService.weatherReport$;
  }
}

