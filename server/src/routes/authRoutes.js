import { Router } from "express";
import { getMe, login, register, updateMe } from "../controllers/authController.js";
import { verifyToken } from "../middleware/auth.js";

export const AuthRouter = Router();

AuthRouter.post("/auth/register", register);
AuthRouter.post("/auth/login", login);
AuthRouter.get("/auth/me", verifyToken, getMe);
AuthRouter.put("/auth/me", verifyToken, updateMe);
