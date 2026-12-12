import mongoose from "mongoose";

const taskSchema = mongoose.Schema({
  assignedTo: {
    type: mongoose.Schema.ObjectId,
    ref: "users",
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  assigned: {
    type: Date,
    default: Date.now,
  },
  status: {
    type: String,
    enum: ["pending", "in-progress", "awaiting-approval", "completed"],
    default: "pending",
  },
  deadline: {
    type: Date,
  },
});

const Tasks = mongoose.model("tasks", taskSchema);

export default Tasks;
