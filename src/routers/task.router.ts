import { Router } from "express";
import { createTask, getTasks, updateTask, deleteTask } from "../controllers/task.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import multer from "multer"; 
import { config } from "../configs/config";

const upload = multer({ dest: config.uploadPath });
const router = Router();

router.get("/", authMiddleware, getTasks);
router.post("/", authMiddleware, upload.single("file"), createTask);
router.put("/:id", authMiddleware, updateTask);
router.delete("/:id", authMiddleware, deleteTask);

export default router;


