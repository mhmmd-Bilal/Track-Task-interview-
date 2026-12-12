import express from "express";
import { addTask, listTasks, listTasksByUser, updateTaskStatus } from "../controllers/taskController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const taskRoutes = express.Router();

taskRoutes.route("/").get(protect, admin, listTasks).post(protect, admin, addTask);
taskRoutes.get("/mine", protect, listTasksByUser);
taskRoutes.put("/:id/status", protect, updateTaskStatus);

export default taskRoutes;
