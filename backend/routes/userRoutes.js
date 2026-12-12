import express from "express";
import { addUser, authUser, changePassword, listUsers, logoutUser } from "../controllers/userController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const userRoutes = express.Router();

userRoutes.route("/").post(authUser).get(protect, admin, listUsers);

userRoutes.post("/addUser", protect, admin, addUser);

userRoutes.post("/logout", logoutUser);

userRoutes.put("/password", protect, changePassword);

export default userRoutes;
