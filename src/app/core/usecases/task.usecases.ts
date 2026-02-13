import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Task, createTask } from '../domain/entities/task.entity';
import { TaskRepository } from '../domain/repositories/task.repository';

@Injectable({
  providedIn: 'root'
})
export class GetTasksUseCase {
  constructor(private repository: TaskRepository) {}

  execute(): Observable<Task[]> {
    return this.repository.getTasks();
  }
}

@Injectable({
  providedIn: 'root'
})
export class AddTaskUseCase {
  constructor(private repository: TaskRepository) {}

  execute(taskData: Partial<Task> & { title: string }): Observable<Task> {
    const task = createTask(taskData);
    return this.repository.addTask(task);
  }
}

@Injectable({
  providedIn: 'root'
})
export class UpdateTaskUseCase {
  constructor(private repository: TaskRepository) {}

  execute(task: Task): Observable<Task> {
    return this.repository.updateTask(task);
  }
}

@Injectable({
  providedIn: 'root'
})
export class DeleteTaskUseCase {
  constructor(private repository: TaskRepository) {}

  execute(id: string): Observable<void> {
    return this.repository.deleteTask(id);
  }
}
