import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Duck } from '../models/Duck';
import { DuckService } from '../services/duck.service';

@Component({
  selector: 'app-duck-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './duck-form.component.html',
  styleUrl: './duck-form.component.css',
})
export class DuckFormComponent {

  constructor(private readonly _duckService:DuckService){

  }


  model: Duck = {
    nickName: '',
    age: 0,
    weight: 0,
    id: 0,
    pondId: null,
  };

  submit(form: NgForm) {
    console.log(this.model);
    console.log(form.value);
    if (form.invalid) return;
    console.log(this.model);

    // This is your final "posted" object:
    const duckToPost: Duck = { ...this.model };

    console.log('Submitting duck:', duckToPost);

    this._duckService.registerDuck(duckToPost)
       .subscribe({
      next: res => console.log('created', res),
      error: err => console.error('error', err)
    });

    // Example:
    // this.duckService.createDuck(duckToPost).subscribe(...)
  }

  // “Intense” nickname rule:
  // - 3–16 chars
  // - starts with a letter
  // - letters/numbers allowed
  // - may include single separators (- or _) between chunks
  // Examples valid: Mervin, Sir_Honksalot, Lady-Waddles2
  nickNamePattern = '^[A-Za-z][A-Za-z0-9]*(?:[-_][A-Za-z0-9]+)*$';

  // Debounce-controlled UI state
  showNickNameErrors = false;
  private nickTimer: number | undefined;

  onNickNameTyping() {
    this.showNickNameErrors = false; // hide while typing
    window.clearTimeout(this.nickTimer);

    this.nickTimer = window.setTimeout(() => {
      this.showNickNameErrors = true; // show after user stops typing
    }, 1200);
  }
}
