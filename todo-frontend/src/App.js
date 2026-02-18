import React, { useEffect, useState } from "react";
import { getTodos, createTodo, deleteTodo, updateTodo } from "./services/api";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchTodos = async () => {
    setLoading(true);
    try {
      const res = await getTodos();
      setTodos(res.data);
    } catch (error) {
      console.error("Error fetching todos:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleAdd = async () => {
    if (!title.trim()) return;
    setLoading(true);
    try {
      await createTodo({ title });
      setTitle("");
      fetchTodos();
    } catch (error) {
      console.error("Error adding todo:", error);
    }
    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleAdd();
    }
  };

  const toggleComplete = async (todo) => {
    try {
      await updateTodo(todo.id, { ...todo, completed: !todo.completed });
      fetchTodos();
    } catch (error) {
      console.error("Error updating todo:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      fetchTodos();
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  return (
    <div className="app-container">
      <div className="todo-container">
        <h1 className="app-title">Todo App</h1>
        
        <div className="input-section">
          <input
            type="text"
            className="todo-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter todo..."
          />
          <button className="btn btn-add" onClick={handleAdd} disabled={loading}>
            Add
          </button>
        </div>

        {loading ? (
          <p className="loading">Loading...</p>
        ) : (
          <ul className="todo-list">
            {todos.length === 0 ? (
              <p className="empty-message">No todos yet. Add one above!</p>
            ) : (
              todos.map((todo) => (
                <li key={todo.id} className={`todo-item ${todo.completed ? "completed" : ""}`}>
                  <span 
                    className="todo-text"
                    onClick={() => toggleComplete(todo)}
                  >
                    {todo.title}
                  </span>
                  <div className="todo-actions">
                    <button 
                      className="btn btn-toggle" 
                      onClick={() => toggleComplete(todo)}
                    >
                      {todo.completed ? "Undo" : "Complete"}
                    </button>
                    <button 
                      className="btn btn-delete" 
                      onClick={() => handleDelete(todo.id)}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))
            )}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
