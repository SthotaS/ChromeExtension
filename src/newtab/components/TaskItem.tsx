import { type Task } from '@/storage/storage';

interface TaskItemProps {
  task: Task;
  onDelete: (taskId: string) => Promise<void>;
  onToggle: (taskId: string, completed: boolean) => Promise<void>;
}

export default function TaskItem({ task, onDelete, onToggle }: TaskItemProps) {
  return (
    <li className={`task-item${task.completed ? ' task-item--completed' : ''}`}>
      <label className="task-toggle">
        <input
          checked={task.completed}
          onChange={(event) => onToggle(task.id, event.target.checked)}
          type="checkbox"
        />
        <span className="task-checkmark" aria-hidden="true" />
        <span className="task-text">{task.text}</span>
      </label>

      <button className="ghost-button task-delete" onClick={() => onDelete(task.id)} type="button">
        Delete
      </button>
    </li>
  );
}
