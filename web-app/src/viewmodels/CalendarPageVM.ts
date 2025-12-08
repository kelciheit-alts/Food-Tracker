import { useState } from "react";
import { TaskRepository } from "../data/repositories/TaskRepository";

export function useTasksVM() {
  const repo = new TaskRepository();
  const [tasks, setTasks] = useState([]);

  async function load() {
    setTasks(await repo.getAll());
  }

  async function addTask(title: string) {
    await repo.create(title);
    await load();
  }

  return { tasks, load, addTask };
}
