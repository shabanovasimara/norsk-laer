import bcrypt from "bcryptjs";
import User from "../models/userModel.js";
import { createError } from "../utils/error.js";
import { signToken } from "../utils/token.js";

export const register = async (req, res, next) => {
  const { fullName, email, password } = req.body;
  if (!fullName || !email || !password)
    return next(createError(400, "All fields are required"));
  if (password.length < 6)
    return next(createError(400, "Password must be at least 6 characters"));

  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) return next(createError(409, "Email already exists"));

  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({ fullName, email, password: hash });

  res
    .status(201)
    .json({ message: "Register successful", token: signToken(user), user });
};

export const login = async (req, res, next) => {
  const { email, password } = req.body;
  const user = await User.findOne({
    email: (email || "").toLowerCase(),
  }).select("+password");
  if (!user) return next(createError(400, "Wrong email or password!"));

  const isPasswordCorrect = await bcrypt.compare(password || "", user.password);
  if (!isPasswordCorrect)
    return next(createError(400, "Wrong email or password!"));
  if (user.isBlocked) return next(createError(403, "Your account is blocked"));

  res
    .status(200)
    .json({ message: "Login successful", token: signToken(user), user });
};

export const getMe = async (req, res) => {
  res.json(req.user);
};

export const updateMe = async (req, res, next) => {
  const { fullName, currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user._id).select("+password");
  if (fullName) user.fullName = fullName;
  if (newPassword) {
    const ok = await bcrypt.compare(currentPassword || "", user.password);
    if (!ok) return next(createError(400, "Current password is wrong"));
    if (newPassword.length < 6)
      return next(createError(400, "Password must be at least 6 characters"));
    user.password = await bcrypt.hash(newPassword, 10);
  }
  await user.save();
  res.json(user);
};
