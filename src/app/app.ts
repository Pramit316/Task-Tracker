import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

type Task = {
  taskName: string;
  taskDescription: string;
  completed: boolean;
}

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  protected readonly title = signal('task-tracker');

  isPressed = false;
  editIsPressed = false;
  tasks: Task[] = [];
  private readonly storageKey = 'tasks';

  ngOnInit() {
    this.load();
  }

  taskFormGroup = new FormGroup({
    taskName: new FormControl('', { validators: Validators.required, nonNullable: true }),
    taskDescription: new FormControl('', { validators: Validators.required, nonNullable: true }),
  });
  private oldTask: any;

  protected toggleTask() {
    this.isPressed = !this.isPressed;
  }

  protected onSubmit() {
    const newTask: Task = {
      taskName: this.taskFormGroup.getRawValue().taskName,
      taskDescription: this.taskFormGroup.getRawValue().taskDescription,
      completed: false,
    };

    this.tasks.push(newTask);
    localStorage.setItem(this.storageKey, JSON.stringify(this.tasks));

    this.taskFormGroup.reset();

    this.isPressed = false;
  }

  public load() {
    const storedTask = localStorage.getItem(this.storageKey);

    if (!storedTask) {
      this.tasks = [];
      return;
    }

    this.tasks = JSON.parse(storedTask);
    console.log(this.tasks);
  }

  protected delete(task: Task) {
    this.tasks = this.tasks.filter(t => !(t.taskName === task.taskName && t.taskDescription === task.taskDescription));

    localStorage.setItem(this.storageKey, JSON.stringify(this.tasks));
  }

  protected toggleIsEditPressed(task: Task) {
    console.log(task);
    this.editIsPressed = !this.editIsPressed;
  }

  protected toggleCompleted(task: Task) {
    this.tasks.map(t => {
      if(t.taskName === task.taskName && t.taskDescription === task.taskDescription) {
        t.completed = !t.completed;
      }
    });

    localStorage.setItem(this.storageKey, JSON.stringify(this.tasks));
  }
}
