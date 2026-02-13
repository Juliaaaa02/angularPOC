export interface TaskDto {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  dueDate: string | null;
  priority: string;
  status: string;
  tags: string[];
}
