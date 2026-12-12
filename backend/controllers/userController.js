import Users from "../models/userModel.js";
import expressAsyncHandler from "express-async-handler";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import generateToken from "../utils/generateToken.js";

const addUser = expressAsyncHandler(async (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name and Email Required" });
  }

  const existingUser = await Users.findOne({ email: email });

  if (existingUser) {
    return res.status(400).json({ message: "user exists" });
  }

  const hashedPassword = await bcrypt.hash("123456789", 12);

  const user = await Users.create({
    name,
    email,
    password: hashedPassword,
  });

  res.status(200).json({ message: "User Created" });
});


const authUser = expressAsyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and Password Required" });
  }

  const user = await Users.findOne({ email: email });

  if (user && (await user.comparePassword(password))) {
    generateToken(res, user._id);

    res.status(200).json({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } else {
    res.status(401).json({ message: "Invalid email or password" });
  }
});

const listUsers = expressAsyncHandler(async (req, res) => {
  const users = await Users.find({ role: "user" }).select("name email");
  res.status(200).json(users);
});


const logoutUser = expressAsyncHandler(async (req, res) => {
  res.cookie("jwt", "", {
    httpOnly: true,
    expires: new Date(0),
  });

  res.status(200).json({ message: "Logged Out Successfully" });
});


const changePassword = expressAsyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword || newPassword.length < 8) {
    return res.status(400).json({ message: "at least 8 characters are required" });
  }

  const user = await Users.findById(req.user._id);

  if (!(await user.comparePassword(currentPassword))) {
    return res.status(401).json({ message: "Current password is incorrect" });
  }

  user.password = await bcrypt.hash(newPassword, 12);
  await user.save();

  res.status(200).json({ message: "Password updated" });
});


export { addUser, authUser, changePassword, listUsers, logoutUser };
