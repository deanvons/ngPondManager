import { Component } from '@angular/core';
import { Duck } from '../models/Duck';

@Component({
  selector: 'app-duck-list',
  imports: [],
  templateUrl: './duck-list.component.html',
  styleUrl: './duck-list.component.css',
})
export class DuckListComponent {
  public number: number = 4;



  public doSomething(duck:Duck):number{
    
    return 4;
  }

}
