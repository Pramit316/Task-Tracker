import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('task-tracker');

  isPressed = false;

  protected toggleTask() {
    this.isPressed = !this.isPressed;
  }
}
