import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import api from "../api/axios";

const Dashboard = () => {
  const { user, logout, loadingAuth } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [newTaskTitle, setNewTaskTitle] = useState("");

  useEffect(() => {
    if (!user) return;

    const fetchTasks = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get("/tasks");
        setTasks(res.data);
      } catch {
        setError("Failed to load tasks");
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [user]);

  const handleAddTask = async () => {
    if (!newTaskTitle.trim()) return;
    try {
      const res = await api.post("/tasks", { title: newTaskTitle });
      setTasks((prev) => [...prev, res.data]);
      setNewTaskTitle("");
    } catch {
      alert("Failed to add task");
    }
  };

  const handleEdit = async (id) => {
    const newTitle = prompt("Enter new task title:");
    if (!newTitle) return;

    try {
      const res = await api.put(`/tasks/${id}`, { title: newTitle });
      setTasks((prev) => prev.map((task) => (task.id === id ? res.data : task)));
    } catch {
      alert("Failed to update task");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure to delete this task?")) return;

    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((task) => task.id !== id));
    } catch {
      alert("Failed to delete task");
    }
  };

  if (loadingAuth) return <p>Loading user data...</p>;
  if (!user) return <p>Please log in to see your tasks.</p>;

  return (
    <div style={{ maxWidth: 600, margin: "auto", padding: 20 }}>
      <h1>Welcome, {user.name}!</h1>
      <button onClick={logout} style={{ marginBottom: 20 }}>
        Logout
      </button>

      <div style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="New task title"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          style={{ padding: 8, width: "70%", marginRight: 10 }}
        />
        <button onClick={handleAddTask}>Add</button>
      </div>

      {loading && <p>Loading tasks...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.length === 0 && !loading && <li>No tasks found.</li>}
        {tasks.map((task) => (
          <li
            key={task.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <span>{task.title}</span>
            <div>
              <button
                onClick={() => handleEdit(task.id)}
                style={{ marginRight: 5 }}
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(task.id)}
                style={{ color: "red" }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;
