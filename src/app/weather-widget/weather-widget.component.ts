import { Component, OnInit } from '@angular/core';
import { WeatherService } from '../services/weather.service';
import { WeatherReport } from '../models/WeatherReport';

@Component({
  selector: 'app-weather-widget',
  imports: [],
  templateUrl: './weather-widget.component.html',
  styleUrl: './weather-widget.component.css'
})
export class WeatherWidgetComponent implements OnInit{

  constructor(
    // syntactic sugar for DI
    private readonly weatherService: WeatherService
  ) {}

    public report!: WeatherReport;

    
  ngOnInit(): void {
    // READ
    this.report = this.weatherService.weatherReport;

    // // UPDATE (replace whole object immutably)
    // this.weatherService.weatherReport = {
    //   ...this.weatherService.weatherReport,
    //   temperature: {
    //     ...this.weatherService.weatherReport.temperature,
    //     current: 0
    //   }
    // };
  }
}
