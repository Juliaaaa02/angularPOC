import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task, Priority, TaskStatus } from '../../../core/domain/entities/task.entity';
import { TaskState, StatusFilter, TaskStats } from '../../state/task.state';
import { TaskItemComponent } from '../../components/task-item/task-item.component';
import { StatsRowComponent } from '../../components/stats-row/stats-row.component';
import { FilterChipsComponent } from '../../components/filter-chips/filter-chips.component';
import { TaskDialogComponent, TaskFormData } from '../../components/task-dialog/task-dialog.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TaskItemComponent,
    StatsRowComponent,
    FilterChipsComponent,
    TaskDialogComponent,
    ButtonComponent
  ],
  template: `
    <div class="task-list-page">
      <header class="app-header">
        <h1>📋 Task Manager</h1>
      </header>
      
      <main class="main-content">
        <!-- Statistics -->
        <app-stats-row 
          *ngIf="stats$ | async as stats"
          [stats]="stats"
        ></app-stats-row>
        
        <!-- Search Bar -->
        <div class="search-bar">
          <input
            type="text"
            class="search-input"
            placeholder="🔍 Search tasks..."
            [ngModel]="searchQuery$ | async"
            (ngModelChange)="onSearchChange($event)"
          />
        </div>
        
        <!-- Filter Chips -->
        <app-filter-chips
          [currentFilter]="(statusFilter$ | async) || 'all'"
          (onFilterChange)="onFilterChange($event)"
        ></app-filter-chips>
        
        <!-- Loading State -->
        <div *ngIf="loading$ | async" class="loading">
          Loading tasks...
        </div>
        
        <!-- Error State -->
        <div *ngIf="error$ | async as error" class="error">
          {{ error }}
        </div>
        
        <!-- Task List -->
        <div class="task-list" *ngIf="!(loading$ | async)">
          <ng-container *ngIf="filteredTasks$ | async as tasks">
            <div *ngIf="tasks.length === 0" class="empty-state">
              <p>No tasks found</p>
              <p class="empty-hint">Create a new task to get started!</p>
            </div>
            
            <app-task-item
              *ngFor="let task of tasks; trackBy: trackByTaskId"
              [task]="task"
              (onEdit)="openEditDialog(task)"
              (onDelete)="confirmDelete(task.id)"
              (onStatusChange)="onTaskStatusChange($event)"
            ></app-task-item>
          </ng-container>
        </div>
      </main>
      
      <!-- Add Button -->
      <button class="fab" (click)="openAddDialog()" title="Add new task">
        ➕
      </button>
      
      <!-- Task Dialog -->
      <app-task-dialog
        *ngIf="showDialog"
        [task]="editingTask"
        (onSave)="saveTask($event)"
        (onCancel)="closeDialog()"
      ></app-task-dialog>
      
      <!-- Delete Confirmation -->
      <div *ngIf="deleteConfirmId" class="dialog-overlay" (click)="deleteConfirmId = null">
        <div class="confirm-dialog" (click)="$event.stopPropagation()">
          <h3>Delete Task?</h3>
          <p>Are you sure you want to delete this task? This action cannot be undone.</p>
          <div class="confirm-actions">
            <app-button variant="secondary" (onClick)="deleteConfirmId = null">
              Cancel
            </app-button>
            <app-button variant="danger" (onClick)="deleteTask()">
              Delete
            </app-button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .task-list-page {
      min-height: 100vh;
      background: #f3f4f6;
    }
    .app-header {
      background: linear-gradient(135deg, #3b82f6, #1d4ed8);
      color: white;
      padding: 1.5rem;
      text-align: center;
    }
    .app-header h1 {
      margin: 0;
      font-size: 1.5rem;
      font-weight: 600;
    }
    .main-content {
      max-width: 800px;
      margin: 0 auto;
      padding: 1rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      padding-bottom: 5rem;
    }
    .search-bar {
      background: white;
      border-radius: 0.5rem;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }
    .search-input {
      width: 100%;
      padding: 0.75rem 1rem;
      border: none;
      border-radius: 0.5rem;
      font-size: 1rem;
      outline: none;
      box-sizing: border-box;
    }
    .search-input:focus {
      box-shadow: 0 0 0 2px #3b82f6;
    }
    .task-list {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    .loading, .error, .empty-state {
      text-align: center;
      padding: 2rem;
      background: white;
      border-radius: 0.5rem;
    }
    .error {
      color: #ef4444;
    }
    .empty-state p {
      margin: 0.25rem 0;
      color: #6b7280;
    }
    .empty-hint {
      font-size: 0.875rem;
    }
    .fab {
      position: fixed;
      bottom: 1.5rem;
      right: 1.5rem;
      width: 3.5rem;
      height: 3.5rem;
      border-radius: 50%;
      background: #3b82f6;
      color: white;
      border: none;
      font-size: 1.5rem;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
      transition: all 0.2s ease;
    }
    .fab:hover {
      background: #2563eb;
      transform: scale(1.1);
    }
    .dialog-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 1rem;
    }
    .confirm-dialog {
      background: white;
      padding: 1.5rem;
      border-radius: 0.75rem;
      max-width: 400px;
      width: 100%;
    }
    .confirm-dialog h3 {
      margin: 0 0 0.5rem;
      color: #1f2937;
    }
    .confirm-dialog p {
      color: #6b7280;
      margin-bottom: 1.5rem;
    }
    .confirm-actions {
      display: flex;
      justify-content: flex-end;
      gap: 0.75rem;
    }
  `]
})
export class TaskListPage implements OnInit {
  filteredTasks$: Observable<Task[]>;
  stats$: Observable<TaskStats>;
  loading$: Observable<boolean>;
  error$: Observable<string | null>;
  searchQuery$: Observable<string>;
  statusFilter$: Observable<StatusFilter>;

  showDialog = false;
  editingTask: Task | null = null;
  deleteConfirmId: string | null = null;

  constructor(private taskState: TaskState) {
    this.filteredTasks$ = this.taskState.filteredTasks$;
    this.stats$ = this.taskState.stats$;
    this.loading$ = this.taskState.loading$;
    this.error$ = this.taskState.error$;
    this.searchQuery$ = this.taskState.searchQuery$;
    this.statusFilter$ = this.taskState.statusFilter$;
  }

  ngOnInit(): void {
    this.taskState.loadTasks();
  }

  trackByTaskId(index: number, task: Task): string {
    return task.id;
  }

  onSearchChange(query: string): void {
    this.taskState.setSearchQuery(query);
  }

  onFilterChange(filter: StatusFilter): void {
    this.taskState.setStatusFilter(filter);
  }

  onTaskStatusChange(task: Task): void {
    this.taskState.updateTask(task);
  }

  openAddDialog(): void {
    this.editingTask = null;
    this.showDialog = true;
  }

  openEditDialog(task: Task): void {
    this.editingTask = task;
    this.showDialog = true;
  }

  closeDialog(): void {
    this.showDialog = false;
    this.editingTask = null;
  }

  saveTask(formData: TaskFormData): void {
    const taskData = {
      title: formData.title,
      description: formData.description,
      dueDate: formData.dueDate ? new Date(formData.dueDate) : null,
      priority: formData.priority,
      status: formData.status,
      tags: formData.tags
    };

    if (this.editingTask) {
      this.taskState.updateTask({
        ...this.editingTask,
        ...taskData
      });
    } else {
      this.taskState.addTask(taskData);
    }

    this.closeDialog();
  }

  confirmDelete(id: string): void {
    this.deleteConfirmId = id;
  }

  deleteTask(): void {
    if (this.deleteConfirmId) {
      this.taskState.deleteTask(this.deleteConfirmId);
      this.deleteConfirmId = null;
    }
  }
}
