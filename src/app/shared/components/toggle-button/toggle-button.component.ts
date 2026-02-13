import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-toggle-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      type="button"
      [class.selected]="selected"
      [disabled]="disabled"
      class="toggle-btn"
      (click)="onToggle.emit()"
    >
      <ng-content></ng-content>
    </button>
  `,
  styles: [`
    .toggle-btn {
      padding: 0.5rem 1rem;
      font-size: 0.75rem;
      font-weight: 500;
      border: 1px solid #e5e7eb;
      border-radius: 9999px;
      background: white;
      color: #6b7280;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .toggle-btn:hover:not(:disabled) {
      background: #f3f4f6;
    }
    .toggle-btn.selected {
      background: #3b82f6;
      border-color: #3b82f6;
      color: white;
    }
    .toggle-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `]
})
export class ToggleButtonComponent {
  @Input() selected = false;
  @Input() disabled = false;
  @Output() onToggle = new EventEmitter<void>();
}
