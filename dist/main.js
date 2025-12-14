"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express = require("express");
const data_source_1 = require("./configs/data-source");
const auth_router_1 = __importDefault(require("./routers/auth.router"));
const task_router_1 = __importDefault(require("./routers/task.router"));
const config_1 = require("./configs/config");
const error_middleware_1 = require("../src/middlewares/error.middleware");
const app = express();
app.use(express.json());
app.use("/upload", express.static("upload"));
app.use("/api/auth", auth_router_1.default);
app.use("/api/tasks", task_router_1.default);
app.use(error_middleware_1.errorHandler);
data_source_1.AppDataSource.initialize().then(() => {
    app.listen(config_1.config.port, () => console.log(`Server running on port ${config_1.config.port}`));
});
