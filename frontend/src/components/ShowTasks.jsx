import { useEffect, useState } from "react";

export default function ShowTasks({refreshCount}) {
  const bgClasses = [
    "list-group-item-primary",
    "list-group-item-success",
    "list-group-item-danger",
    "list-group-item-warning",
    "list-group-item-info",
  ];

  const userId = localStorage.getItem("userId");
  const [allTasks, setAllTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    let ignore = false;

    async function fetchTasks() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(`http://localhost:8080/tasks/${userId}`);
        if (!res.ok) {
          throw new Error("Failed to load tasks");
        }
                          
        const data = await res.json();
        const tasksArray = Array.isArray(data) ? data : data.tasks ?? [];

        if (!ignore) {
          setAllTasks(tasksArray);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchTasks();

    return () => {
      ignore = true;
    };
  }, [userId,refreshCount]);

  async function onDeleteTask(taskId) {
    try {
      const res = await fetch(`http://localhost:8080/tasks/deleteTask/${taskId}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to delete task");
      }

      setAllTasks((prev) => prev.filter((item) => (item._id ?? item.id) !== taskId));
    } catch (err) {
      console.error("Delete error:", err);
    }
  }

  return (
    <div className="screen-wrapper">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-3">
            {loading ? (
              <h2 className="text-center mb-3 mt-5">Loading Tasks...</h2>
            ) : error ? (
              <h2 className="text-center mb-3 mt-5 text-danger">{error}</h2>
            ) : allTasks.length === 0 ? (
              <h2 className="text-center mb-3 mt-5">No Tasks Yet!</h2>
            ) : (
              <h2 className="text-center mb-3 mt-5">Your Tasks</h2>
            )}

            <ul className="list-group">
              {allTasks.map((task, index) => {
                const taskId = task._id ?? task.id ?? index;
                
                const taskText =
                  typeof task === "string"
                    ? task
                    : task.title ?? task.name ?? task.task ?? "";

                return (
                  <li
                    key={taskId}
                    className={`list-group-item ${
                      bgClasses[index % bgClasses.length]
                    } mb-3 shadow rounded-pill border-0 px-4 d-flex align-items-center`}
                  >
                    <span
                      className="badge bg-white text-dark rounded-circle me-3 shadow-sm"
                      style={{
                        width: "30px",
                        height: "30px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {index + 1}
                    </span>

                    <span className="fw-bold flex-grow-1 text-start">
                      {taskText}
                    </span>

                    <button
                      type="button"
                      className="btn btn-sm btn-light rounded-circle"
                      onClick={() => onDeleteTask(taskId)}
                    >
                      Delete
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}