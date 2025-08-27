interface Todo {
  id: number;
  title: string;
  note?: string;
  created: number;
  done: boolean;
}

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}


export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <li
      className={`flex flex-col border-b border-gray-200 py-2 select-none ${todo.done ? "line-through text-gray-400" : "text-black"}`}
      style={{ fontFamily: 'Roboto Mono, monospace' }}
    >
      <div className="flex items-center">
        <span
          className="flex-1 cursor-pointer text-lg font-bold"
          onClick={() => onToggle(todo.id)}
        >
          {todo.title}
        </span>
        <button
          className="ml-4 px-3 py-1 border border-gray-400 bg-white text-black hover:bg-gray-100 text-base"
          onClick={() => onDelete(todo.id)}
          aria-label="Delete todo"
        >
          ✕
        </button>
      </div>
      {todo.note && (
        <div className="text-base text-gray-600 mt-1 ml-1">{todo.note}</div>
      )}
      <div className="text-xs text-gray-400 mt-1 ml-1">Created: {new Date(todo.created).toLocaleString()}</div>
    </li>
  );
}
