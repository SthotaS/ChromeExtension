import { useState, type FormEvent } from 'react';

interface TaskInputProps {
  onAddTask: (taskText: string) => Promise<void>;
}

export default function TaskInput({ onAddTask }: TaskInputProps) {
  const [taskText, setTaskText] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedTask = taskText.trim();
    if (!trimmedTask) {
      return;
    }

    await onAddTask(trimmedTask);
    setTaskText('');
  }

  return (
    <form className="task-input-row" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="task-input">
        Add a task
      </label>
      <input
        id="task-input"
        className="task-input"
        maxLength={120}
        onChange={(event) => setTaskText(event.target.value)}
        placeholder="Add your next task and press Enter"
        type="text"
        value={taskText}
      />
      <button className="primary-button" type="submit">
        Add task
      </button>
    </form>
  );
}
