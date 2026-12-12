import Users from "../models/userModel.js";
import Tasks from "../models/taskModel.js";
import expressAsyncHandler from "express-async-handler";

const addTask = expressAsyncHandler(async (req, res) => {
  const { assignedTo, title, description, deadline } = req.body;

  if (!assignedTo || !title || !description) {
    res.status(400);
    throw new Error("assignedTo, title and description are required");
  }

  const user = await Users.findById(assignedTo);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  const task = await Tasks.create({ assignedTo, title, description, deadline });

  res.status(201).json(task);
});

const listTasks = expressAsyncHandler(async (req, res) => {
  const tasks = await Tasks.find({})
    .populate("assignedTo", "name email")
    .sort({ assigned: -1 });

  res.status(200).json(tasks);
});

const listTasksByUser = expressAsyncHandler(async (req, res) => {
  const tasks = await Tasks.find({ assignedTo: req.user._id }).sort({ assigned: -1 });

  res.status(200).json(tasks);
});


const updateTaskStatus = expressAsyncHandler(async (req, res) => {
  let { status } = req.body;
  const isAdmin = req.user.role === "admin";
  const allowed = isAdmin
    ? Tasks.schema.path("status").enumValues
    : ["pending", "in-progress", "completed"];

  if (!allowed.includes(status)) {
    res.status(400);
    throw new Error(`status must be one of: ${allowed.join(", ")}`);
  }

  const task = await Tasks.findById(req.params.id);
  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  if (!isAdmin) {
    if (!task.assignedTo.equals(req.user._id)) {
      res.status(403);
      throw new Error("Not your task");
    }
    if (task.status === "completed") {
      res.status(400);
      throw new Error("Task already approved");
    }
    if (status === "completed") status = "awaiting-approval";
  }

  task.status = status;
  await task.save();

  res.status(200).json(task);
});

export { addTask, listTasks, listTasksByUser, updateTaskStatus };