import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Task } from '../../core/domain/entities/task.entity';
import { TaskRepository } from '../../core/domain/repositories/task.repository';
import { LocalStorageDatasource } from '../datasources/local-storage.datasource';
import { TaskMapper } from '../mappers/task.mapper';

@Injectable({
  providedIn: 'root'
})
export class TaskRepositoryImpl extends TaskRepository {
  constructor(private datasource: LocalStorageDatasource) {
    super();
  }

  getTasks(): Observable<Task[]> {
    const dtos = this.datasource.getTasks();
    const tasks = dtos.map(dto => TaskMapper.toEntity(dto));
    return of(tasks);
  }

  getTaskById(id: string): Observable<Task | null> {
    const dto = this.datasource.getTaskById(id);
    return of(dto ? TaskMapper.toEntity(dto) : null);
  }

  addTask(task: Task): Observable<Task> {
    const dto = TaskMapper.toDto(task);
    this.datasource.addTask(dto);
    return of(task);
  }

  updateTask(task: Task): Observable<Task> {
    const dto = TaskMapper.toDto(task);
    this.datasource.updateTask(dto);
    return of(task);
  }

  deleteTask(id: string): Observable<void> {
    this.datasource.deleteTask(id);
    return of(undefined);
  }
}
