"use client";

import { useState } from "react";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [task, setTask] = useState<string>("");

  const addTodo = () => {
    if (!task.trim()) return;

    const newTodo: Todo = {
      id: Date.now(),
      title: task,
      completed: false,
    };

    setTodos((previous) => [...previous, newTodo]);
    setTask("");
  };

  return (
    <main className="min-h-screen flex  flex-1 items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-lg">
        <h1 className="mb-6 text-3xl font-bold text-gray-800">
          Todo Application
        </h1>
        <div className="mb-6 flex gap-2">
          <input
            type="text"
            placeholder="Enter a task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="flex-1 rounded-lg text-gray-600 border border-gray-300 px-4 py-2 outline-none focus:border-blue-500 "
          />
          <button
            onClick={addTodo}
            className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white hover:bg-blue-700"
          >
            Add
          </button>
        </div>

        <ul className="space-y-3">
          {todos.map((todo) => (
            <li key={todo.id} className="rounded-lg border p-3">
              {todo.title}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
