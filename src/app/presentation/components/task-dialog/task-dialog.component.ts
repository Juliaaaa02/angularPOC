import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task, TaskStatus, Priority } from '../../../core/domain/entities/task.entity';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { TextInputComponent } from '../../../shared/components/text-input/text-input.component';

export interface TaskFormData {
  title: string;
  description: string;
  dueDate: string;
  priority: Priority;
  status: TaskStatus;
  tags: string[];
}

@Component({
  selector: 'app-task-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonComponent, TextInputComponent],
  template: `
    <div class="dialog-overlay" (click)="onCancel.emit()">
      <div class="dialog" (click)="$event.stopPropagation()">
        <div class="dialog-header">
          <h2>{{ task ? 'Edit Task' : 'New Task' }}</h2>
          <button class="close-btn" (click)="onCancel.emit()">✕</button>
        </div>
        
        <form (ngSubmit)="onSubmit()" class="dialog-content">
          <div class="form-group">
            <app-text-input
              label="Title *"
              placeholder="Enter task title"
              [(ngModel)]="formData.title"
              name="title"
              [error]="titleError"
            ></app-text-input>
          </div>
          
          <div class="form-group">
            <label class="label">Description</label>
            <textarea
              class="textarea"
              placeholder="Enter description (optional)"
              [(ngModel)]="formData.description"
              name="description"
              rows="3"
            ></textarea>
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label class="label">Due Date</label>
              <input
                type="date"
                class="input"
                [(ngModel)]="formData.dueDate"
                name="dueDate"
              />
            </div>
            
            <div class="form-group">
              <label class="label">Priority</label>
              <select class="input" [(ngModel)]="formData.priority" name="priority">
                <option [value]="Priority.Low">Low</option>
                <option [value]="Priority.Medium">Medium</option>
                <option [value]="Priority.High">High</option>
                <option [value]="Priority.Urgent">Urgent</option>
              </select>
            </div>
          </div>
          
          <div class="form-group" *ngIf="task">
            <label class="label">Status</label>
            <select class="input" [(ngModel)]="formData.status" name="status">
              <option [value]="TaskStatus.ToDo">To Do</option>
              <option [value]="TaskStatus.InProgress">In Progress</option>
              <option [value]="TaskStatus.Completed">Completed</option>
            </select>
          </div>
          
          <div class="form-group">
            <label class="label">Tags</label>
            <div class="tags-input">
              <div class="tags-list">
                <span *ngFor="let tag of formData.tags; let i = index" class="tag">
                  {{ tag }}
                  <button type="button" class="remove-tag" (click)="removeTag(i)">✕</button>
                </span>
              </div>
              <input
                type="text"
                class="tag-input"
                placeholder="Add tag and press Enter"
                [(ngModel)]="newTag"
                name="newTag"
                (keydown.enter)="addTag($event)"
              />
            </div>
          </div>
          
          <div class="dialog-actions">
            <app-button variant="secondary" (onClick)="onCancel.emit()">
              Cancel
            </app-button>
            <app-button type="submit" variant="primary">
              {{ task ? 'Save Changes' : 'Create Task' }}
            </app-button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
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
    .dialog {
      background: white;
      border-radius: 0.75rem;
      width: 100%;
      max-width: 500px;
      max-height: 90vh;
      overflow: auto;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
    }
    .dialog-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1rem 1.5rem;
      border-bottom: 1px solid #e5e7eb;
    }
    .dialog-header h2 {
      margin: 0;
      font-size: 1.25rem;
      font-weight: 600;
      color: #1f2937;
    }
    .close-btn {
      background: none;
      border: none;
      font-size: 1.25rem;
      cursor: pointer;
      color: #6b7280;
      padding: 0.25rem;
    }
    .close-btn:hover {
      color: #1f2937;
    }
    .dialog-content {
      padding: 1.5rem;
    }
    .form-group {
      margin-bottom: 1rem;
    }
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }
    .label {
      display: block;
      font-size: 0.875rem;
      font-weight: 500;
      color: #374151;
      margin-bottom: 0.25rem;
    }
    .input, .textarea {
      width: 100%;
      padding: 0.625rem 0.75rem;
      font-size: 0.875rem;
      border: 1px solid #d1d5db;
      border-radius: 0.5rem;
      outline: none;
      transition: border-color 0.2s, box-shadow 0.2s;
      box-sizing: border-box;
    }
    .input:focus, .textarea:focus {
      border-color: #3b82f6;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }
    .textarea {
      resize: vertical;
      font-family: inherit;
    }
    .tags-input {
      border: 1px solid #d1d5db;
      border-radius: 0.5rem;
      padding: 0.5rem;
    }
    .tags-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.25rem;
      margin-bottom: 0.5rem;
    }
    .tag {
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      background: #e5e7eb;
      color: #374151;
      font-size: 0.75rem;
      padding: 0.25rem 0.5rem;
      border-radius: 9999px;
    }
    .remove-tag {
      background: none;
      border: none;
      cursor: pointer;
      font-size: 0.75rem;
      color: #6b7280;
      padding: 0;
      line-height: 1;
    }
    .tag-input {
      width: 100%;
      border: none;
      outline: none;
      font-size: 0.875rem;
      padding: 0.25rem;
    }
    .dialog-actions {
      display: flex;
      justify-content: flex-end;
      gap: 0.75rem;
      padding-top: 1rem;
      border-top: 1px solid #e5e7eb;
      margin-top: 1rem;
    }
  `]
})
export class TaskDialogComponent implements OnInit {
  @Input() task: Task | null = null;
  @Output() onSave = new EventEmitter<TaskFormData>();
  @Output() onCancel = new EventEmitter<void>();

  Priority = Priority;
  TaskStatus = TaskStatus;

  formData: TaskFormData = {
    title: '',
    description: '',
    dueDate: '',
    priority: Priority.Medium,
    status: TaskStatus.ToDo,
    tags: []
  };

  newTag = '';
  titleError = '';

  ngOnInit(): void {
    if (this.task) {
      this.formData = {
        title: this.task.title,
        description: this.task.description,
        dueDate: this.task.dueDate 
          ? new Date(this.task.dueDate).toISOString().split('T')[0] 
          : '',
        priority: this.task.priority,
        status: this.task.status,
        tags: [...this.task.tags]
      };
    }
  }

  addTag(event: Event): void {
    event.preventDefault();
    const tag = this.newTag.trim();
    if (tag && !this.formData.tags.includes(tag)) {
      this.formData.tags.push(tag);
    }
    this.newTag = '';
  }

  removeTag(index: number): void {
    this.formData.tags.splice(index, 1);
  }

  onSubmit(): void {
    this.titleError = '';
    
    if (!this.formData.title.trim()) {
      this.titleError = 'Title is required';
      return;
    }
    
    this.onSave.emit(this.formData);
  }
}
