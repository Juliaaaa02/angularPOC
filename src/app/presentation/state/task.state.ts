import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, combineLatest, map } from 'rxjs';
import { Task, TaskStatus, isOverdue } from '../../core/domain/entities/task.entity';
import { 
  GetTasksUseCase, 
  AddTaskUseCase, 
  UpdateTaskUseCase, 
  DeleteTaskUseCase 
} from '../../core/usecases/task.usecases';

export type StatusFilter = 'all' | TaskStatus;

export interface TaskStats {
  total: number;
  active: number;
  completed: number;
  overdue: number;
}

@Injectable({
  providedIn: 'root'
})
export class TaskState {
  private tasksSubject = new BehaviorSubject<Task[]>([]);
  private searchQuerySubject = new BehaviorSubject<string>('');
  private statusFilterSubject = new BehaviorSubject<StatusFilter>('all');
  private loadingSubject = new BehaviorSubject<boolean>(false);
  private errorSubject = new BehaviorSubject<string | null>(null);

  tasks$ = this.tasksSubject.asObservable();
  searchQuery$ = this.searchQuerySubject.asObservable();
  statusFilter$ = this.statusFilterSubject.asObservable();
  loading$ = this.loadingSubject.asObservable();
  error$ = this.errorSubject.asObservable();

  filteredTasks$: Observable<Task[]> = combineLatest([
    this.tasks$,
    this.searchQuery$,
    this.statusFilter$
  ]).pipe(
    map(([tasks, query, filter]) => {
      let filtered = tasks;

      // Filter by status
      if (filter !== 'all') {
        filtered = filtered.filter(t => t.status === filter);
      }

      // Filter by search query
      if (query.trim()) {
        const lowerQuery = query.toLowerCase();
        filtered = filtered.filter(t =>
          t.title.toLowerCase().includes(lowerQuery) ||
          t.description.toLowerCase().includes(lowerQuery) ||
          t.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
        );
      }

      // Sort: Overdue first → Due date → Priority
      return this.sortTasks(filtered);
    })
  );

  stats$: Observable<TaskStats> = this.tasks$.pipe(
    map(tasks => ({
      total: tasks.length,
      active: tasks.filter(t => t.status !== TaskStatus.Completed).length,
      completed: tasks.filter(t => t.status === TaskStatus.Completed).length,
      overdue: tasks.filter(t => isOverdue(t)).length
    }))
  );

  constructor(
    private getTasksUseCase: GetTasksUseCase,
    private addTaskUseCase: AddTaskUseCase,
    private updateTaskUseCase: UpdateTaskUseCase,
    private deleteTaskUseCase: DeleteTaskUseCase
  ) {}

  loadTasks(): void {
    this.loadingSubject.next(true);
    this.errorSubject.next(null);
    
    this.getTasksUseCase.execute().subscribe({
      next: (tasks) => {
        this.tasksSubject.next(tasks);
        this.loadingSubject.next(false);
      },
      error: (err) => {
        this.errorSubject.next('Failed to load tasks');
        this.loadingSubject.next(false);
      }
    });
  }

  addTask(taskData: Partial<Task> & { title: string }): void {
    this.addTaskUseCase.execute(taskData).subscribe({
      next: (task) => {
        const tasks = [...this.tasksSubject.value, task];
        this.tasksSubject.next(tasks);
      },
      error: () => this.errorSubject.next('Failed to add task')
    });
  }

  updateTask(task: Task): void {
    this.updateTaskUseCase.execute(task).subscribe({
      next: (updated) => {
        const tasks = this.tasksSubject.value.map(t => 
          t.id === updated.id ? updated : t
        );
        this.tasksSubject.next(tasks);
      },
      error: () => this.errorSubject.next('Failed to update task')
    });
  }

  deleteTask(id: string): void {
    this.deleteTaskUseCase.execute(id).subscribe({
      next: () => {
        const tasks = this.tasksSubject.value.filter(t => t.id !== id);
        this.tasksSubject.next(tasks);
      },
      error: () => this.errorSubject.next('Failed to delete task')
    });
  }

  setSearchQuery(query: string): void {
    this.searchQuerySubject.next(query);
  }

  setStatusFilter(filter: StatusFilter): void {
    this.statusFilterSubject.next(filter);
  }

  private sortTasks(tasks: Task[]): Task[] {
    const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 };
    
    return [...tasks].sort((a, b) => {
      // Overdue first
      const aOverdue = isOverdue(a);
      const bOverdue = isOverdue(b);
      if (aOverdue && !bOverdue) return -1;
      if (!aOverdue && bOverdue) return 1;

      // Then by due date
      if (a.dueDate && b.dueDate) {
        const dateDiff = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        if (dateDiff !== 0) return dateDiff;
      }
      if (a.dueDate && !b.dueDate) return -1;
      if (!a.dueDate && b.dueDate) return 1;

      // Then by priority
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });
  }
}
