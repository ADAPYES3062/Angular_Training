import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CounterService {
  private counterSource = new BehaviorSubject<number>(0);
  currentCounter = this.counterSource.asObservable();

  increment() {
    this.counterSource.next(this.counterSource.value + 1);
  }

  decrement() {
    this.counterSource.next(this.counterSource.value - 1);
  }

  reset() {
    this.counterSource.next(0);
  }
}
