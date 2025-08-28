import React, { useState, useRef, useEffect } from "react";

export default function TodoItem({ todo, toggleTodo, deleteTodo, updateTodo }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);
  const inputRef = useRef(null);

  useEffect(() => {
    if (editing) {
      inputRef.current.focus();
    }
  }, [editing]);

  function handleKey(e) {
    if (e.key === "Enter") {
      updateTodo(todo.id, draft);
      setEditing(false);
    } else if (e.key === "Escape") {
      setDraft(todo.text);
      setEditing(false);
    }
  }

  return (
    <li className="todo-item">
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
        />
        {editing ? (
          <input
            ref={inputRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKey}
            onBlur={() => {
              updateTodo(todo.id, draft);
              setEditing(false);
            }}
          />
        ) : (
          <span className={todo.completed ? "done" : ""}>{todo.text}</span>
        )}
      </label>
      <div className="actions">
        {!editing && <button onClick={() => setEditing(true)}>✏️</button>}
        <button onClick={() => deleteTodo(todo.id)}>🗑️</button>
      </div>
    </li>
  );
}
