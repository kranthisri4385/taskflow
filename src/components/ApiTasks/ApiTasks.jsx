import { useEffect, useState } from "react";
import { fetchTasks } from "../../services/api";
import "./ApiTasks.css";

function ApiTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadTasks() {
      try {
        const data = await fetchTasks();
        setTasks(data);
      } catch (err) {
        setError("Failed to load tasks.");
      } finally {
        setLoading(false);
      }
    }

    loadTasks();
  }, []);

  if (loading) return <p>Loading tasks...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="api-tasks">
      <h2>Tasks from API</h2>

      {tasks.map((task) => (
        <div key={task.id} className="api-task">
          <p>{task.title}</p>
          <span>{task.completed ? "✅ Completed" : "⏳ Pending"}</span>
        </div>
      ))}
    </div>
  );
}

export default ApiTasks;