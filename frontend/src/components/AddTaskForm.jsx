import { useState } from "react";

function AddTaskForm({onTaskAdded}) {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const userId=localStorage.getItem("userId")

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !userId) return;

    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/tasks/addTask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          userId,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        console.error("Failed to add task:", data.message);
        return;
      }

      setTitle(""); 
      onTaskAdded?.();
      if (onTaskAdded && data.task) {
        onTaskAdded(data.task); 
      }
    } catch (err) {
      console.error("Network error:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
     <h1 className="text-center mt-4">To-Do App</h1>

    <form className="custom-form" onSubmit={handleSubmit}>
        <div className="d-flex justify-content-center align-items-center gap-2 mt-3">
          <label htmlFor="taskInput" className="visually-hidden">
            Enter task
          </label>
      <input
        id="taskInput"
        type="text"
        placeholder="Enter task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button type="submit"  className="btn btn-primary"  disabled={loading}>
        {loading ? "Saving..." : "Add Task"}
      </button>
      </div>
    </form>
    </div>
  );
}

export default AddTaskForm;