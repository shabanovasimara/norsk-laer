import { Router } from "express";
import { deleteUser, getMyLibrary, getUsers, updateUser } from "../controllers/userController.js";
import { verifyAdmin, verifyToken } from "../middleware/auth.js";

export const UserRouter = Router();

UserRouter.get("/me/library", verifyToken, getMyLibrary);

// Admin
UserRouter.get("/users", verifyAdmin, getUsers);
UserRouter.patch("/users/:id", verifyAdmin, updateUser);
UserRouter.delete("/users/:id", verifyAdmin, deleteUser);
