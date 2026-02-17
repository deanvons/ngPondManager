import { Component } from '@angular/core';
import { DuckListComponent } from "../../duck-list/duck-list.component";

@Component({
  selector: 'app-duck-page',
  imports: [DuckListComponent],
  templateUrl: './duck-page.page.html',
  styleUrl: './duck-page.page.css'
})
export class DuckPagePage {

}
