import TodoItem from "./TodoItem";

interface Todo {
  id: number;
  title: string;
  note?: string;
  created: number;
  done: boolean;
}

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}


export default function TodoList({ todos, onToggle, onDelete }: TodoListProps) {
  return (
    <ul className="w-full flex flex-col gap-0 mt-4">
      {todos.length === 0 ? (
        <li className="text-gray-400 text-center py-4">No todos yet.</li>
      ) : (
        todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
        ))
      )}
    </ul>
  );
}
