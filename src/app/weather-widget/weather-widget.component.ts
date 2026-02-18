import { Component, OnInit } from '@angular/core';
import { WeatherService } from '../services/weather.service';
import { WeatherReport } from '../models/WeatherReport';

@Component({
  selector: 'app-weather-widget',
  imports: [],
  templateUrl: './weather-widget.component.html',
  styleUrl: './weather-widget.component.css',
})
export class WeatherWidgetComponent implements OnInit {
  constructor(
    // syntactic sugar for DI
    private readonly _weatherService: WeatherService,
  ) {}

  //public report!: WeatherReport;
  get report(): WeatherReport {
    return this._weatherService.weatherReport;
  }

  set report(value: WeatherReport) {
    this._weatherService.weatherReport = value;
  }

  ngOnInit(): void {
    //this.updateReport();
    // READ / manual load of state
    // this.report = this._weatherService.weatherReport;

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
