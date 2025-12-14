"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskService = void 0;
const data_source_1 = require("../configs/data-source");
const task_entity_1 = require("../models/task.entity");
const taskRepo = data_source_1.AppDataSource.getRepository(task_entity_1.Task);
class TaskService {
    async create(data) {
        const task = taskRepo.create(data);
        return await taskRepo.save(task);
    }
    async getAll(userId) {
        return await taskRepo.find({ where: { user: { id: userId } } });
    }
    async getById(id) {
        return await taskRepo.findOne({ where: { id } });
    }
    async update(id, data) {
        await taskRepo.update(id, data);
        return this.getById(id);
    }
    async delete(id) {
        return await taskRepo.delete(id);
    }
}
exports.TaskService = TaskService;
