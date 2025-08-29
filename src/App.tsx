import React, { useState } from "react";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

type Tab = "all" | "pending" | "completed";

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState("");
  const [activeTab, setActiveTab] = useState<Tab>("all");

  const addTodo = () => {
    if (!newTodo.trim()) return;
    setTodos([...todos, { id: Date.now(), text: newTodo, completed: false }]);
    setNewTodo("");
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const remaining = todos.filter((todo) => !todo.completed).length;

  const filteredTodos = todos.filter((todo) => {
    if (activeTab === "pending") return !todo.completed;
    if (activeTab === "completed") return todo.completed;
    return true;
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 antialiased font-sans">
      <div className="max-w-md w-full p-6 bg-white rounded-2xl shadow-md">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-center text-amber-700">
            ALEXANDROS TODOS
          </h1>
        </header>

        <main>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              addTodo();
            }}
            className="flex mb-6"
          >
            <label htmlFor="new-task" className="sr-only">
              Добавить задачу
            </label>
            <input
              id="new-task"
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              placeholder="Новая задача"
              className="flex-1 p-2 border border-amber-300 rounded-l bg-white placeholder-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
            <button
              type="submit"
              className="px-4 bg-amber-500 text-white rounded-r hover:bg-amber-600 transition-colors"
            >
              Добавить
            </button>
          </form>

          <nav className="flex mb-4 border-b border-amber-200">
            {(["all", "pending", "completed"] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 transition-colors ${
                  activeTab === tab
                    ? "border-b-2 border-amber-600 font-semibold text-amber-700"
                    : "text-gray-500 hover:text-amber-600"
                }`}
              >
                {tab === "all"
                  ? "Все"
                  : tab === "pending"
                  ? "Активные"
                  : "Выполненные"}
              </button>
            ))}
          </nav>

          <section>
            <ul>
              {filteredTodos.length === 0 ? (
                <li className="text-gray-400 italic">Задач нет</li>
              ) : (
                filteredTodos.map((todo) => (
                  <li
                    key={todo.id}
                    className="flex items-center mb-2 px-2 py-1 rounded hover:bg-amber-50"
                  >
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                      className="mr-2 cursor-pointer accent-amber-500"
                      aria-label={`Отметить «${todo.text}» как ${
                        todo.completed ? "невыполненную" : "выполненную"
                      }`}
                    />
                    <span
                      className={
                        todo.completed
                          ? "line-through text-gray-400"
                          : "text-amber-800"
                      }
                    >
                      {todo.text}
                    </span>
                  </li>
                ))
              )}
            </ul>
          </section>
        </main>

        <footer className="flex justify-between items-center border-t border-amber-200 pt-4 mt-4">
          <span className="text-amber-700">Осталось: {remaining}</span>
          <button
            onClick={clearCompleted}
            className="px-3 py-1 bg-amber-600 text-white rounded hover:bg-amber-700 transition-colors"
          >
            Очистить выполненные
          </button>
        </footer>
      </div>
    </div>
  );
};

export default App;
