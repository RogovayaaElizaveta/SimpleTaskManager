import { AppDataSource } from "../configs/data-source";
import { Task } from "../models/task.entity";

const taskRepo = AppDataSource.getRepository(Task);

export class TaskService {
  async create(data: Partial<Task>) {
    const task = taskRepo.create(data);
    return await taskRepo.save(task);
  }

  async getAll(userId: string) {
    return await taskRepo.find({ where: { user: { id: userId } } });
  }

  async getById(id: string) {
    return await taskRepo.findOne({ where: { id } });
  }

  async update(id: string, data: Partial<Task>) {
    await taskRepo.update(id, data);
    return this.getById(id);
  }

  async delete(id: string) {
    return await taskRepo.delete(id);
  }
}
