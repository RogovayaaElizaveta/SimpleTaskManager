import { Request, Response } from "express";
import { TaskService } from "../services/task.service";

const taskService = new TaskService();

export const createTask = async (req: Request, res: Response) => {
  const data = req.body;
  if (req.file) data.file = req.file.filename;
  (data as any).user = { id: (req as any).user.id };
  const task = await taskService.create(data);
  res.json(task);
};

export const getTasks = async (req: Request, res: Response) => {
  const tasks = await taskService.getAll((req as any).user.id);
  res.json(tasks);
};

export const updateTask = async (req: Request, res: Response) => {
  const updated = await taskService.update(req.params.id, req.body);
  res.json(updated);
};

export const deleteTask = async (req: Request, res: Response) => {
  await taskService.delete(req.params.id);
  res.json({ message: "Deleted" });
};
