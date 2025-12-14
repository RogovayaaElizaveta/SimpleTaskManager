"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTask = exports.updateTask = exports.getTasks = exports.createTask = void 0;
const task_service_1 = require("../services/task.service");
const taskService = new task_service_1.TaskService();
const createTask = async (req, res) => {
    const data = req.body;
    if (req.file)
        data.file = req.file.filename;
    data.user = { id: req.user.id };
    const task = await taskService.create(data);
    res.json(task);
};
exports.createTask = createTask;
const getTasks = async (req, res) => {
    const tasks = await taskService.getAll(req.user.id);
    res.json(tasks);
};
exports.getTasks = getTasks;
const updateTask = async (req, res) => {
    const updated = await taskService.update(req.params.id, req.body);
    res.json(updated);
};
exports.updateTask = updateTask;
const deleteTask = async (req, res) => {
    await taskService.delete(req.params.id);
    res.json({ message: "Deleted" });
};
exports.deleteTask = deleteTask;
