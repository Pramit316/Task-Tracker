import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { TaskService } from './services/taskService';
import { Task } from './models/task.model';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  constructor(private taskService: TaskService) {}

  protected readonly title = signal('task-tracker');

  private readonly storageKey = 'tasks';

  editingTask: Task | null = null;
  tasks: Task[] = [];

  isPressed = false;

  ngOnInit() {
    this.tasks = [...this.taskService.load(this.storageKey)];
  }

  taskFormGroup = new FormGroup({
    id: new FormControl(Date.now()),
    taskName: new FormControl('', { validators: Validators.required, nonNullable: true }),
    taskDescription: new FormControl('', { validators: Validators.required, nonNullable: true }),
  });

  public toggleTask() {
    this.isPressed = !this.isPressed;
  }

  public editTask(task: Task) {
    this.editingTask = task;
    this.isPressed = true;
    this.taskFormGroup.patchValue({
      id: task.id,
      taskName: task.taskName,
      taskDescription: task.taskDescription,
    });
  }

  protected onSubmit() {
    if (this.taskFormGroup.invalid) return;

    const formValue = this.taskFormGroup.value;

    if (this.editingTask) {
      this.editingTask.taskName = <string>formValue.taskName;
      this.editingTask.taskDescription = <string>formValue.taskDescription;
    } else {
      this.tasks.push({
        id: Date.now(),
        taskName: formValue.taskName!,
        taskDescription: formValue.taskDescription!,
        completed: false,
      });
    }

    this.taskService.save(this.tasks, this.storageKey);

    this.taskFormGroup.reset();
    this.editingTask = null;
    this.isPressed = false;
  }

  protected delete(task: Task) {
    this.tasks = this.taskService.delete(this.tasks, task);
    this.taskService.save(this.tasks, this.storageKey);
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
