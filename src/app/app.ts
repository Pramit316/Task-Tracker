import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('task-tracker');

  isPressed = false;

  taskFormGroup = new FormGroup({
    taskName : new FormControl(''),
    taskDescription : new FormControl('')
  })

  protected toggleTask() {
    this.isPressed = !this.isPressed;
  }

  protected onSubmit() {
    alert(`Task Name: ${this.taskFormGroup.value.taskName}, Task Description: ${this.taskFormGroup.value.taskDescription}`);
  }
}
