"use client";

import { useState, useEffect } from "react";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

type FilterType = "all" | "active" | "completed";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [task, setTask] = useState<string>("");
  const [filter, setFilter] = useState<FilterType>("all");
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editedTitle, setEditedTitle] = useState<string>("");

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

  const toggleTodo = (id: number) => {
    setTodos((previosTodos) =>
      previosTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const deleteTodo = (id: number) => {
    setTodos((previousTodos) => previousTodos.filter((todo) => todo.id !== id));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") {
      return !todo.completed;
    }

    if (filter === "completed") {
      return todo.completed;
    }

    return true;
  });

  useEffect(() => {
    const savedTodos = localStorage.getItem("todos");
    if (savedTodos) {
      try {
        setTodos(JSON.parse(savedTodos));
      } catch (err) {
        throw new Error("unable to parse todos");
      }
    }

    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos, isLoaded]);

  const totalTodos = todos.length;

  const completedTodos = todos.filter((todo) => todo.completed).length;

  const activeTodos = totalTodos - completedTodos;

  const editTodo = (todo: Todo) => {
    setEditingId(todo.id);
    setEditedTitle(todo.title);
  };

  const saveTodo = (id: number) => {
    if (!editedTitle.trim()) return;

    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, title: editedTitle.trim() } : todo,
      ),
    );

    setEditingId(null);
    setEditedTitle("");
  };

  return (
    <main className="min-h-screen flex  flex-1 items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-lg">
        <h1 className="mb-6 text-3xl font-bold text-gray-800">
          Todo Application
        </h1>
        <div className="mb-6 grid grid-cols-3 gap-3">
          <div className="rounded-lg bg-blue-50 p-3 text-center">
            <p className="text-2xl font-bold text-blue-600">{totalTodos}</p>
            <p className="text-sm text-gray-600">Total</p>
          </div>

          <div className="rounded-lg bg-orange-50 p-3 text-center">
            <p className="text-2xl font-bold text-orange-600">{activeTodos}</p>
            <p className="text-sm text-gray-600">Active</p>
          </div>

          <div className="rounded-lg bg-green-50 p-3 text-center">
            <p className="text-2xl font-bold text-green-600">
              {completedTodos}
            </p>
            <p className="text-sm text-gray-600">Completed</p>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            addTodo();
          }}
          className="mb-6 flex gap-2"
        >
          <label htmlFor="todo-input" className="sr-only">
            Enter a task
          </label>
          <input
            type="text"
            placeholder="Enter a task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="flex-1 rounded-lg text-gray-600 border border-gray-300 px-4 py-2 outline-none focus:border-blue-500 "
          />
          <button
            type="submit"
            onClick={addTodo}
            className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white hover:bg-blue-700"
          >
            Add
          </button>
        </form>

        <div className="mb-4 flex gap-2">
          {(["all", "active", "completed"] as const).map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-lg px-4 py-2 text-sm font-medium capitalize ${
                filter === item
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <ul className="space-y-3">
          {filteredTodos.length === 0 ? (
            <li className="py-8 text-center text-gray-500">
              {todos.length === 0
                ? "No tasks yet. Add your first task!"
                : "No tasks found for this filter."}
            </li>
          ) : (
            filteredTodos.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center justify-between gap-3 rounded-lg border p-3"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  {editingId !== todo.id && (
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                      className="h-4 w-4 cursor-pointer accent-blue-600"
                    />
                  )}

                  {editingId === todo.id ? (
                    <input
                      type="text"
                      value={editedTitle}
                      onChange={(e) => setEditedTitle(e.target.value)}
                      className="min-w-0 flex-1 text-gray-600 rounded border px-2 py-1 outline-none focus:border-blue-500"
                    />
                  ) : (
                    <span
                      className={`break-words ${
                        todo.completed
                          ? "text-gray-400 line-through"
                          : "text-gray-800"
                      }`}
                    >
                      {todo.title}
                    </span>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {editingId === todo.id ? (
                    <>
                      <button
                        onClick={() => saveTodo(todo.id)}
                        className="text-sm font-medium text-green-600"
                      >
                        Save
                      </button>

                      <button
                        onClick={() => {
                          setEditingId(null);
                          setEditedTitle("");
                        }}
                        className="text-sm text-gray-500"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => editTodo(todo)}
                        disabled={todo.completed}
                        className="text-sm font-medium text-blue-600 disabled:opacity-40"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteTodo(todo.id)}
                        aria-label={`Delete ${todo.title}`}
                        className="text-sm font-medium text-red-500"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </main>
  );
}
