import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Duck } from '../models/Duck';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-duck',
  imports: [CommonModule],
  templateUrl: './duck.component.html',
  styleUrl: './duck.component.css'
})
export class DuckComponent {

  @Input()
  public duck:Duck|undefined

    @Output() duckSelectedEvent: EventEmitter<number> = new EventEmitter();

    selected(): void {
    this.duckSelectedEvent.emit(this.duck?.id);
  }
  


}
