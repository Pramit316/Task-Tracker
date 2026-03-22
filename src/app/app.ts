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
  id: number;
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
  tasks: Task[] = [];
  editingTask: Task | null = null;

  private readonly storageKey = 'tasks';

  ngOnInit() {
    this.load();
  }

  taskFormGroup = new FormGroup({
    id: new FormControl(Date.now()),
    taskName: new FormControl('', { validators: Validators.required, nonNullable: true }),
    taskDescription: new FormControl('', { validators: Validators.required, nonNullable: true }),
  });
  private oldTask: any;

  protected toggleTask() {
    this.isPressed = !this.isPressed;
  }

  protected onSubmit() {
   if(this.taskFormGroup.invalid) return;

   const formValue = this.taskFormGroup.value;

   if(this.editingTask) {
     this.editingTask.taskName = <string>formValue.taskName;
     this.editingTask.taskDescription = <string>formValue.taskDescription;
   } else {
     this.tasks.push({
       id: Date.now(),
       taskName: formValue.taskName!,
       taskDescription: formValue.taskDescription!,
       completed: false,
     })
   }

   localStorage.setItem(this.storageKey, JSON.stringify(this.tasks));

   this.taskFormGroup.reset();
   this.editingTask = null;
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

  protected editTask(task: Task) {
    this.editingTask = task;
    this.isPressed = true;
    this.taskFormGroup.patchValue({
      id: task.id,
      taskName: task.taskName,
      taskDescription: task.taskDescription
    });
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
