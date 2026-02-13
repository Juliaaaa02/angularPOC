import { Injectable } from '@angular/core';
import { TaskDto } from '../dto/task.dto';

const STORAGE_KEY = 'tasks';

@Injectable({
  providedIn: 'root'
})
export class LocalStorageDatasource {
  getTasks(): TaskDto[] {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      return [];
    }
    try {
      return JSON.parse(data) as TaskDto[];
    } catch {
      return [];
    }
  }

  saveTasks(tasks: TaskDto[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  getTaskById(id: string): TaskDto | null {
    const tasks = this.getTasks();
    return tasks.find(t => t.id === id) || null;
  }

  addTask(task: TaskDto): TaskDto {
    const tasks = this.getTasks();
    tasks.push(task);
    this.saveTasks(tasks);
    return task;
  }

  updateTask(task: TaskDto): TaskDto {
    const tasks = this.getTasks();
    const index = tasks.findIndex(t => t.id === task.id);
    if (index !== -1) {
      tasks[index] = task;
      this.saveTasks(tasks);
    }
    return task;
  }

  deleteTask(id: string): void {
    const tasks = this.getTasks();
    const filtered = tasks.filter(t => t.id !== id);
    this.saveTasks(filtered);
  }
}
