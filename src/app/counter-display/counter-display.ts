import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CounterService } from '../counter-service';

@Component({
  selector: 'app-counter-display',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './counter-display.html',
  styleUrls: ['./counter-display.css'],
})
export class CounterDisplay implements OnInit {
  counter = 0;

  constructor(private counterService: CounterService) {}

  ngOnInit() {
    this.counterService.currentCounter.subscribe((value) => {
      this.counter = value;
    });
  }
}
