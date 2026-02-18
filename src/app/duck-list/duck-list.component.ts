import { Component, OnInit } from '@angular/core';
import { Duck } from '../models/Duck';
import { DuckComponent } from '../duck/duck.component';
import { CommonModule } from '@angular/common';
import { DuckService } from '../services/duck.service';
import { filter, tap, map } from 'rxjs';
import { WeatherReport } from '../models/WeatherReport';
import { WeatherService } from '../services/weather.service';
import { WeatherWidgetComponent } from '../weather-widget/weather-widget.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-duck-list',
  imports: [DuckComponent, CommonModule, WeatherWidgetComponent],
  templateUrl: './duck-list.component.html',
  styleUrl: './duck-list.component.css',
})
export class DuckListComponent implements OnInit {
  private readonly _duckService: DuckService;
  private readonly _weatherService: WeatherService;
  private readonly _router: Router;

  constructor(
    duckService: DuckService,
    weatherService: WeatherService,
    router: Router,
  ) {
    this._duckService = duckService;
    this._weatherService = weatherService;
    this._router = router;
  }

  public number: number = 4;

  public sampleDuck: Duck = {
    nickName: 'Sir Honksalot',
    age: 5,
    weight: 4.85,
    id: 2,
    pondId: null,
  };

  public sampleDucks: Duck[] = [
    { nickName: 'Sample Quakcs', age: 2, weight: 3.4, id: 1, pondId: null },
    { nickName: 'Sir Honksalot', age: 5, weight: 4.85, id: 2, pondId: null },
    { nickName: 'Lady Waddles', age: 1, weight: 2.1, id: 3, pondId: null },
    { nickName: 'Mervin', age: 2, weight: 5, id: 4, pondId: null },
    { nickName: 'Sir Testalot', age: 2, weight: 3.5, id: 6, pondId: null },
  ];

  // reading lifted state
  // replace this with proxy pattern below
  //public report!: WeatherReport;

  // this ties the getter from the service to a variable called report
  get report(): WeatherReport {
    return this._weatherService.weatherReport;
  }

  set report(value: WeatherReport) {
    this._weatherService.weatherReport = value;
  }

  //load real duck data
  public ngOnInit(): void {
    // replace this with proxy pattern above
    //this.report = this._weatherService.weatherReport;

    // fetch the data and store it ?
    this._duckService
      .getDucks()
      .pipe(
        tap((currentData) => console.log(currentData)),
        map((ducks) => ducks.map((duck) => ({ ...duck, weight: 0 }))), //reset weight
        tap((currentData) => console.log(currentData)),
      )
      .subscribe((ducks) => (this.sampleDucks = ducks));

    this._duckService.showSampleJokeThenCoffee();
  }

  public doSomething(duck: Duck): number {
    return 4;
  }

  public handleDuckSelected(duckId: number) {
    //alert(`Duck selected ${duckId}`);
    this._router.navigate(['/details', duckId]);
  }

  public goToDetails() {
    this._router.navigate(['/details', 0]);
  }

  public updateReport() {
    console.log('updating');
    this._weatherService.weatherReport = {
      ...this.report,
      touched: true,
      wind: { speed: 0, direction: 'No' },
      conditions: { ...this.report.conditions, summary: 'Sunny' },
    };
    //this.report = this._weatherService.weatherReport;
  }
}
