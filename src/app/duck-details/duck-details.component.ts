import { Component, OnInit } from '@angular/core';
import { WeatherReport } from '../models/WeatherReport';
import { WeatherService } from '../services/weather.service';
import { ActivatedRoute } from '@angular/router';
import { DuckService } from '../services/duck.service';
import { Duck } from '../models/Duck';

@Component({
  selector: 'app-duck-details',
  imports: [],
  templateUrl: './duck-details.component.html',
  styleUrl: './duck-details.component.css'
})
export class DuckDetailsComponent implements OnInit{
  constructor(
    // syntactic sugar for DI
    private readonly weatherService: WeatherService,private readonly _url:ActivatedRoute, private readonly _duckService:DuckService
  ) {}

    public report!: WeatherReport;
    public duck:Duck|undefined;

    
  ngOnInit(): void {
    // READ
    //this.report = this.weatherService.weatherReport;

    console.log(this._url?.snapshot.paramMap.get('duckId'));

    

    this._duckService.getDuck(Number(this._url?.snapshot.paramMap.get('duckId')))
    .subscribe((duck:Duck)=>this.duck=duck)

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
