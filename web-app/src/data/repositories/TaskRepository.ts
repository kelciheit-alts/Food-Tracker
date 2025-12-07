import { API_URL } from "../api";
import { Task } from "../models/Task";

export class TaskRepository {
  async getAll(): Promise<Task[]> {
    const res = await fetch(`${API_URL}/tasks`);
    return await res.json();
  }

  async create(title: string): Promise<Task> {
    const res = await fetch(`${API_URL}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    return await res.json();
  }
}
