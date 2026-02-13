import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskStats } from '../../state/task.state';

@Component({
  selector: 'app-stats-row',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="stats-row">
      <div class="stat-item">
        <span class="stat-value">{{ stats.total }}</span>
        <span class="stat-label">Total</span>
      </div>
      <div class="stat-item">
        <span class="stat-value active">{{ stats.active }}</span>
        <span class="stat-label">Active</span>
      </div>
      <div class="stat-item">
        <span class="stat-value completed">{{ stats.completed }}</span>
        <span class="stat-label">Completed</span>
      </div>
      <div class="stat-item">
        <span class="stat-value overdue">{{ stats.overdue }}</span>
        <span class="stat-label">Overdue</span>
      </div>
    </div>
  `,
  styles: [`
    .stats-row {
      display: flex;
      gap: 1rem;
      background: white;
      padding: 1rem;
      border-radius: 0.75rem;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }
    .stat-item {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 0.5rem;
    }
    .stat-value {
      font-size: 1.5rem;
      font-weight: 700;
      color: #374151;
    }
    .stat-value.active { color: #3b82f6; }
    .stat-value.completed { color: #10b981; }
    .stat-value.overdue { color: #ef4444; }
    .stat-label {
      font-size: 0.75rem;
      color: #6b7280;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
  `]
})
export class StatsRowComponent {
  @Input({ required: true }) stats!: TaskStats;
}
