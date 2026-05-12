import TaskInput from '@/newtab/components/TaskInput';
import TaskItem from '@/newtab/components/TaskItem';
import {
  addTask,
  deleteTask,
  updateTask,
  type Task,
} from '@/storage/storage';
import { generateTaskId } from '@/utils/taskId';

interface TaskListProps {
  tasks: Task[];
  onTasksChange: (tasks: Task[]) => void;
}

export default function TaskList({ tasks, onTasksChange }: TaskListProps) {
  async function handleAddTask(taskText: string) {
    const newTask: Task = {
      id: generateTaskId(),
      text: taskText,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    await addTask(newTask);
    onTasksChange([...tasks, newTask]);
  }

  async function handleToggleTask(taskId: string, completed: boolean) {
    await updateTask(taskId, { completed });
    onTasksChange(
      tasks.map((task) => (task.id === taskId ? { ...task, completed } : task))
    );
  }

  async function handleDeleteTask(taskId: string) {
    await deleteTask(taskId);
    onTasksChange(tasks.filter((task) => task.id !== taskId));
  }

  const sortedTasks = [...tasks].sort((left, right) => {
    if (left.completed !== right.completed) {
      return Number(left.completed) - Number(right.completed);
    }

    return new Date(left.createdAt).getTime() - new Date(right.createdAt).getTime();
  });

  return (
    <section className="task-card" aria-labelledby="task-list-title">
      <div className="task-header">
        <div>
          <p className="section-label">Task list</p>
          <h3 id="task-list-title">Keep the next few steps visible</h3>
        </div>
        <span className="status-pill">{tasks.length} total</span>
      </div>

      <TaskInput onAddTask={handleAddTask} />

      {sortedTasks.length === 0 ? (
        <p className="task-empty">Add your first task to keep today moving.</p>
      ) : (
        <ul className="task-list">
          {sortedTasks.map((task) => (
            <TaskItem
              key={task.id}
              onDelete={handleDeleteTask}
              onToggle={handleToggleTask}
              task={task}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
