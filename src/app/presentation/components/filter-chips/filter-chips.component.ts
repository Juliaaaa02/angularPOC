import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskStatus } from '../../../core/domain/entities/task.entity';
import { StatusFilter } from '../../state/task.state';
import { ToggleButtonComponent } from '../../../shared/components/toggle-button/toggle-button.component';

@Component({
  selector: 'app-filter-chips',
  standalone: true,
  imports: [CommonModule, ToggleButtonComponent],
  template: `
    <div class="filter-chips">
      <app-toggle-button 
        [selected]="currentFilter === 'all'"
        (onToggle)="onFilterChange.emit('all')"
      >
        All
      </app-toggle-button>
      <app-toggle-button 
        [selected]="currentFilter === TaskStatus.ToDo"
        (onToggle)="onFilterChange.emit(TaskStatus.ToDo)"
      >
        To Do
      </app-toggle-button>
      <app-toggle-button 
        [selected]="currentFilter === TaskStatus.InProgress"
        (onToggle)="onFilterChange.emit(TaskStatus.InProgress)"
      >
        In Progress
      </app-toggle-button>
      <app-toggle-button 
        [selected]="currentFilter === TaskStatus.Completed"
        (onToggle)="onFilterChange.emit(TaskStatus.Completed)"
      >
        Completed
      </app-toggle-button>
    </div>
  `,
  styles: [`
    .filter-chips {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }
  `]
})
export class FilterChipsComponent {
  @Input() currentFilter: StatusFilter = 'all';
  @Output() onFilterChange = new EventEmitter<StatusFilter>();

  TaskStatus = TaskStatus;
}
