import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
import { createError } from "../utils/error.js";

export const verifyToken = async (req, res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.split(" ")[1] : req.cookies?.access_token;
  if (!token) return next(createError(401, "You are not authenticated!"));

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId);
    if (!user) return next(createError(401, "User not found"));
    if (user.isBlocked) return next(createError(403, "Your account is blocked"));
    req.user = user;
    next();
  } catch {
    next(createError(401, "Token is not valid!"));
  }
};

export const verifyAdmin = (req, res, next) => {
  verifyToken(req, res, (err) => {
    if (err) return next(err);
    if (req.user.role !== "admin") return next(createError(403, "You are not authorized!"));
    next();
  });
};

// İstifadəçi daxil olubsa req.user doldurur, olmayıbsa sadəcə davam edir
export const optionalAuth = async (req, res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.split(" ")[1] : null;
  if (!token) return next();
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.userId);
  } catch {
    req.user = undefined;
  }
  next();
};
