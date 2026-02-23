import type { Todo } from '../types';

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const priorityLabel: Record<Todo['priority'], string> = {
  high: '高',
  medium: '中',
  low: '低',
};

export function TodoItem({ todo, onToggle, onDelete }: Props) {
  return (
    <li className={`todo-item${todo.completed ? ' completed' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="todo-checkbox"
      />
      <span className={`priority-badge priority-${todo.priority}`}>
        {priorityLabel[todo.priority]}
      </span>
      <span className="todo-text">{todo.text}</span>
      <button
        onClick={() => onDelete(todo.id)}
        className="delete-btn"
        aria-label="削除"
      >
        ✕
      </button>
    </li>
  );
}
