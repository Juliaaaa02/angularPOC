import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task, TaskStatus, Priority, isOverdue, isDueToday } from '../../../core/domain/entities/task.entity';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div 
      class="task-item" 
      [class.completed]="task.status === TaskStatus.Completed"
      [class.overdue]="isTaskOverdue"
    >
      <div class="task-checkbox">
        <input 
          type="checkbox" 
          [checked]="task.status === TaskStatus.Completed"
          (change)="onToggleComplete()"
          class="checkbox"
        />
      </div>
      
      <div class="task-content" (click)="onEdit.emit(task)">
        <div class="task-header">
          <span class="task-title">{{ task.title }}</span>
          <span class="priority-badge" [class]="'priority-' + task.priority">
            {{ task.priority }}
          </span>
        </div>
        
        <p *ngIf="task.description" class="task-description">
          {{ task.description | slice:0:100 }}{{ task.description.length > 100 ? '...' : '' }}
        </p>
        
        <div class="task-meta">
          <span *ngIf="task.dueDate" class="due-date" [class.overdue]="isTaskOverdue" [class.due-today]="isTaskDueToday">
            📅 {{ formatDate(task.dueDate) }}
          </span>
          <span class="status-badge" [class]="'status-' + task.status">
            {{ formatStatus(task.status) }}
          </span>
        </div>
        
        <div *ngIf="task.tags.length > 0" class="tags">
          <span *ngFor="let tag of task.tags" class="tag">{{ tag }}</span>
        </div>
      </div>
      
      <button class="delete-btn" (click)="onDelete.emit(task.id)" title="Delete task">
        🗑️
      </button>
    </div>
  `,
  styles: [`
    .task-item {
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      padding: 1rem;
      background: white;
      border-radius: 0.5rem;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      transition: all 0.2s ease;
      border-left: 4px solid transparent;
    }
    .task-item:hover {
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
    .task-item.overdue {
      border-left-color: #ef4444;
      background: #fef2f2;
    }
    .task-item.completed {
      opacity: 0.7;
      background: #f9fafb;
    }
    .task-checkbox {
      padding-top: 0.125rem;
    }
    .checkbox {
      width: 1.25rem;
      height: 1.25rem;
      cursor: pointer;
      accent-color: #3b82f6;
    }
    .task-content {
      flex: 1;
      cursor: pointer;
    }
    .task-header {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.25rem;
    }
    .task-title {
      font-weight: 600;
      color: #1f2937;
    }
    .completed .task-title {
      text-decoration: line-through;
      color: #9ca3af;
    }
    .priority-badge {
      font-size: 0.625rem;
      font-weight: 600;
      text-transform: uppercase;
      padding: 0.125rem 0.375rem;
      border-radius: 9999px;
    }
    .priority-low { background: #dbeafe; color: #1e40af; }
    .priority-medium { background: #fef3c7; color: #92400e; }
    .priority-high { background: #fed7aa; color: #c2410c; }
    .priority-urgent { background: #fecaca; color: #b91c1c; }
    .task-description {
      font-size: 0.875rem;
      color: #6b7280;
      margin: 0.25rem 0;
    }
    .task-meta {
      display: flex;
      gap: 0.75rem;
      font-size: 0.75rem;
      color: #6b7280;
      margin-top: 0.5rem;
    }
    .due-date.overdue {
      color: #ef4444;
      font-weight: 600;
    }
    .due-date.due-today {
      color: #f59e0b;
      font-weight: 600;
    }
    .status-badge {
      padding: 0.125rem 0.375rem;
      border-radius: 0.25rem;
      font-weight: 500;
    }
    .status-todo { background: #e5e7eb; color: #374151; }
    .status-inProgress { background: #dbeafe; color: #1e40af; }
    .status-completed { background: #d1fae5; color: #065f46; }
    .tags {
      display: flex;
      gap: 0.25rem;
      margin-top: 0.5rem;
      flex-wrap: wrap;
    }
    .tag {
      font-size: 0.625rem;
      background: #e5e7eb;
      color: #4b5563;
      padding: 0.125rem 0.5rem;
      border-radius: 9999px;
    }
    .delete-btn {
      background: none;
      border: none;
      cursor: pointer;
      padding: 0.25rem;
      opacity: 0.5;
      transition: opacity 0.2s;
    }
    .delete-btn:hover {
      opacity: 1;
    }
  `]
})
export class TaskItemComponent {
  @Input({ required: true }) task!: Task;
  @Output() onEdit = new EventEmitter<Task>();
  @Output() onDelete = new EventEmitter<string>();
  @Output() onStatusChange = new EventEmitter<Task>();

  TaskStatus = TaskStatus;

  get isTaskOverdue(): boolean {
    return isOverdue(this.task);
  }

  get isTaskDueToday(): boolean {
    return isDueToday(this.task);
  }

  onToggleComplete(): void {
    const newStatus = this.task.status === TaskStatus.Completed 
      ? TaskStatus.ToDo 
      : TaskStatus.Completed;
    this.onStatusChange.emit({ ...this.task, status: newStatus });
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString();
  }

  formatStatus(status: TaskStatus): string {
    switch (status) {
      case TaskStatus.ToDo: return 'To Do';
      case TaskStatus.InProgress: return 'In Progress';
      case TaskStatus.Completed: return 'Completed';
    }
  }
}
