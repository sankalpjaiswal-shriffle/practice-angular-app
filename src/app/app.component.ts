import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'practice-angular-app';

  name = 'Sankalp Jaiswal';

  showComponent = true;

  changeName() {
    this.name = 'John Doe';
  }

  toggleComponent() {
    this.showComponent = !this.showComponent;
  }
}
