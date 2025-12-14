import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "../models/user.entity";
import { Task } from "../models/task.entity";
const dotenv = require( "dotenv");
dotenv.config();

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "5432"),
  username: process.env.DB_USER || "user",
  password: process.env.DB_PASSWORD || "password",
  database: process.env.DB_NAME || "simpletaskmanager",
  synchronize: true,
  logging: false,
  entities: [User, Task],
});
