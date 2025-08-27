
import React, { useState, useEffect } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

interface Todo {
  id: number;
  title: string;
  note?: string;
  created: number;
  done: boolean;
}

const STORAGE_KEY = "todos-v1";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [showWarning, setShowWarning] = useState(true);

  // Load todos from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setTodos(JSON.parse(stored));
      } catch {}
    }
  }, []);

  // Save todos to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  function handleAdd() {
    if (!title.trim()) return;
    setTodos([
      ...todos,
      {
        id: Date.now(),
        title: title.trim(),
        note: note.trim() || undefined,
        created: Date.now(),
        done: false,
      },
    ]);
    setTitle("");
    setNote("");
  }

  function handleToggle(id: number) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  }

  function handleDelete(id: number) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  return (
    <main
      className="min-h-screen w-full flex flex-col items-start justify-start bg-white text-black p-0"
      style={{ fontFamily: 'Roboto Mono, monospace', letterSpacing: '0.05em' }}
    >
      <div className="w-full max-w-xl mx-auto mt-8 px-4">
        <h1 className="text-4xl font-bold mb-4 tracking-wide select-none" style={{ fontFamily: 'Roboto Mono, monospace' }}>
          Todo App
        </h1>
        {showWarning && (
          <div className="mb-4 p-4 border border-red-400 bg-red-50 text-red-700 text-sm rounded" role="alert">
            <strong>Warning:</strong> Your todos are saved in this browser's localStorage. Clearing cache or opening this site in another browser/device will result in loss of data.
            <button
              className="ml-4 px-2 py-1 text-xs border border-red-400 bg-white text-red-700 rounded hover:bg-red-100"
              onClick={() => setShowWarning(false)}
            >
              Dismiss
            </button>
          </div>
        )}
        <section className="flex flex-col gap-6">
          <TodoInput
            title={title}
            note={note}
            onTitleChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
            onNoteChange={(e: React.ChangeEvent<HTMLInputElement>) => setNote(e.target.value)}
            onAdd={handleAdd}
          />
          <TodoList todos={todos} onToggle={handleToggle} onDelete={handleDelete} />
        </section>

      </div>
    </main>
  );
}
