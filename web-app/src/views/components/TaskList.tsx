import { useEffect } from "react";
import { useTasksVM } from "../../viewmodels/useTasksVM";

export default function TaskList() {
  const { tasks, load, addTask } = useTasksVM();

  useEffect(() => { load(); }, []);

  return (
    <div>
      <h1>Tasks</h1>
      <button onClick={() => addTask(prompt("Task name") || "")}>
        Add Task
      </button>
      <ul>
        {tasks.map((t: any) => (
          <li key={t.id}>{t.title}</li>
        ))}
      </ul>
    </div>
  );
}
