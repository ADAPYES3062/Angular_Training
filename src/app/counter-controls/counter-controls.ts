import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CounterService } from '../counter-service';

@Component({
  selector: 'app-counter-controls',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './counter-controls.html',
  styleUrls: ['./counter-controls.css'],
})
export class CounterControls {
  constructor(private counterService: CounterService) {}

  increment() {
    this.counterService.increment();
  }

  decrement() {
    this.counterService.decrement();
  }

  reset() {
    this.counterService.reset();
  }
}
