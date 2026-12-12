import expressAsyncHandler from "express-async-handler";
import Users from "../models/userModel.js";
import jwt from "jsonwebtoken";

const protect = expressAsyncHandler(async (req, res, next) => {
  let token;

  token = req.cookies.jwt;

  if (token) {
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      res.status(401);
      throw new Error("Not Authorised, token failed");
    }

    req.user = await Users.findById(decoded.userId).select("-password");

    if (!req.user) {
      res.status(401);
      throw new Error("Not Authorised, user no longer exists");
    }

    next();
  } else {
    res.status(401);
    throw new Error("Not Authorised, no token");
  }
});

const admin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(401);
    throw new Error("Not Authorised as an admin");
  }
};

export { protect, admin };
