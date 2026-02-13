import { Task, Priority, TaskStatus } from '../../core/domain/entities/task.entity';
import { TaskDto } from '../dto/task.dto';

export class TaskMapper {
  static toEntity(dto: TaskDto): Task {
    return {
      id: dto.id,
      title: dto.title,
      description: dto.description,
      createdAt: new Date(dto.createdAt),
      dueDate: dto.dueDate ? new Date(dto.dueDate) : null,
      priority: dto.priority as Priority,
      status: dto.status as TaskStatus,
      tags: dto.tags
    };
  }

  static toDto(entity: Task): TaskDto {
    return {
      id: entity.id,
      title: entity.title,
      description: entity.description,
      createdAt: entity.createdAt.toISOString(),
      dueDate: entity.dueDate ? entity.dueDate.toISOString() : null,
      priority: entity.priority,
      status: entity.status,
      tags: entity.tags
    };
  }
}
