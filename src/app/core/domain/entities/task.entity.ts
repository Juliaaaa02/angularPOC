export enum Priority {
  Low = 'low',
  Medium = 'medium',
  High = 'high',
  Urgent = 'urgent'
}

export enum TaskStatus {
  ToDo = 'todo',
  InProgress = 'inProgress',
  Completed = 'completed'
}

export interface Task {
  id: string;
  title: string;
  description: string;
  createdAt: Date;
  dueDate: Date | null;
  priority: Priority;
  status: TaskStatus;
  tags: string[];
}

export function isOverdue(task: Task): boolean {
  if (!task.dueDate || task.status === TaskStatus.Completed) {
    return false;
  }
  return new Date(task.dueDate) < new Date();
}

export function isDueToday(task: Task): boolean {
  if (!task.dueDate) {
    return false;
  }
  const today = new Date();
  const dueDate = new Date(task.dueDate);
  return (
    dueDate.getFullYear() === today.getFullYear() &&
    dueDate.getMonth() === today.getMonth() &&
    dueDate.getDate() === today.getDate()
  );
}

export function createTask(partial: Partial<Task> & { title: string }): Task {
  return {
    id: crypto.randomUUID(),
    title: partial.title,
    description: partial.description || '',
    createdAt: new Date(),
    dueDate: partial.dueDate || null,
    priority: partial.priority || Priority.Medium,
    status: partial.status || TaskStatus.ToDo,
    tags: partial.tags || []
  };
}
