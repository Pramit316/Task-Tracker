import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {

  public load(storageKey: string) {
    const storedTask = localStorage.getItem(storageKey);

    if (!storedTask) {
      return [];
    }

    return JSON.parse(storedTask);
  }

  public delete(tasks: Task[], task: Task) {
    return tasks.filter(
      (t) => !(t.id === task.id),
    );
  }

  save(tasks: Task[],storageKey: string) {
    localStorage.setItem(storageKey, JSON.stringify(tasks));
  }
}
