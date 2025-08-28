import React, { useState, useEffect, useRef, useMemo } from "react";
import TodoItem from "./components/TodoItem";
import Footer from "./components/Footer";   // ⬅️ Import footer

const STORAGE_KEY = "todo-list-v1";
const uid = () => Math.random().toString(36).slice(2) + Date.now().toString(36);

export default function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [quote, setQuote] = useState(null);

  const inputRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    fetch("https://api.quotable.io/random?tags=motivational|inspirational")
      .then((r) => r.json())
      .then((data) => setQuote(data))
      .catch(() => {});
  }, []);

  function addTodo(text) {
    if (!text.trim()) return;
    setTodos((prev) => [
      { id: uid(), text: text.trim(), completed: false, createdAt: Date.now() },
      ...prev,
    ]);
  }

  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  function updateTodo(id, newText) {
    if (!newText.trim()) return;
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: newText.trim() } : t))
    );
  }

  const visible = useMemo(() => {
    let list = [...todos];
    if (filter === "active") list = list.filter((t) => !t.completed);
    if (filter === "completed") list = list.filter((t) => t.completed);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((t) => t.text.toLowerCase().includes(q));
    }
    return list.sort((a, b) => b.createdAt - a.createdAt);
  }, [todos, filter, query]);

  function onSubmit(e) {
    e.preventDefault();
    const value = inputRef.current.value;
    addTodo(value);
    inputRef.current.value = "";
  }

  return (
    <div className="app">
      <h1>Todo List</h1>
      {quote && (
        <blockquote>
          “{quote.content}” — <em>{quote.author}</em>
        </blockquote>
      )}

      <form onSubmit={onSubmit} className="add-form">
        <input ref={inputRef} placeholder="Add a new task..." />
        <button type="submit">Add</button>
      </form>

      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <input
          placeholder="Search..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <ul className="list">
        {visible.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
            updateTodo={updateTodo}
          />
        ))}
      </ul>

      {/* Footer always at bottom */}
      <Footer />
    </div>
  );
}
