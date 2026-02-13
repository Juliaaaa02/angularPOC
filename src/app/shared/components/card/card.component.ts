import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card">
      <div *ngIf="icon || title" class="card-header">
        <span *ngIf="icon" class="icon">{{ icon }}</span>
        <span *ngIf="title" class="title">{{ title }}</span>
      </div>
      <div class="card-content">
        <ng-content></ng-content>
      </div>
    </div>
  `,
  styles: [`
    .card {
      background: white;
      border-radius: 0.75rem;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      padding: 1rem;
    }
    .card-header {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.75rem;
    }
    .icon {
      font-size: 1.25rem;
    }
    .title {
      font-weight: 600;
      color: #374151;
    }
    .card-content {
      color: #6b7280;
    }
  `]
})
export class CardComponent {
  @Input() icon = '';
  @Input() title = '';
}
