const  express = require( "express");
import { AppDataSource } from "./configs/data-source";
import authRouter from "./routers/auth.router";
import taskRouter from "./routers/task.router";
import { config } from "./configs/config";
import { errorHandler } from "../src/middlewares/error.middleware";

const app = express();
app.use(express.json());
app.use("/upload", express.static("upload"));

app.use("/api/auth", authRouter);
app.use("/api/tasks", taskRouter);

app.use(errorHandler);

AppDataSource.initialize().then(() => {
  app.listen(config.port, () => console.log(`Server running on port ${config.port}`));
});
