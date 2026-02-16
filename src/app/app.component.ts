import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DuckListComponent } from "./duck-list/duck-list.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DuckListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'ng-pondmanager';
}
