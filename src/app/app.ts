import { Component } from '@angular/core';
import { CounterDisplay } from './counter-display/counter-display';
import { CounterControls } from './counter-controls/counter-controls';
import { Counter } from './counter/counter';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CounterDisplay, CounterControls, Counter],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {}
