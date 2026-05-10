import { Component } from '@angular/core';

@Component({
  selector: 'app-day-1-task',
  templateUrl: './day-1-task.component.html',
  styleUrls: ['./day-1-task.component.css'],
})
export class Day1TaskComponent {
  // String interpolation
  displayText = 'Welcome to Angular Data Binding Tasks';

  // Counter example
  count = 0;

  incrementCount() {
    this.count++;
  }

  decrementCount() {
    this.count--;
  }

  // Property binding
  isDisabled = true;

  url = 'https://angular.io/assets/images/logos/angular/angular.png';

  // Event binding
  message = 'Hello, Angular!';

  updateMessage(event: any) {
    const value = event.target.value;

    if (value.length > 0) {
      this.message = `Hello, ${value}!`;
    } else {
      this.message = 'Hello, Angular!';
    }
  }

  // Passing values to methods
  inputValue = '';

  showValue(value: string) {
    this.inputValue = value;
    console.log(value);
  }

  // Two-way data binding
  name = '';

  // ngFor example
  products = [
    { name: 'Laptop', price: 55000 },
    { name: 'Mobile', price: 15000 },
    { name: 'Tablet', price: 25000 },
    { name: 'Smart Watch', price: 8000 },
  ];

  // ngIf example
  showText = true;

  toggleText() {
    this.showText = !this.showText;
  }
}
