import { Router } from "express";
import { createCategory, deleteCategory, getCategories, updateCategory } from "../controllers/categoryController.js";
import { verifyAdmin } from "../middleware/auth.js";

export const CategoryRouter = Router();

CategoryRouter.get("/categories", getCategories);
CategoryRouter.post("/categories", verifyAdmin, createCategory);
CategoryRouter.put("/categories/:id", verifyAdmin, updateCategory);
CategoryRouter.delete("/categories/:id", verifyAdmin, deleteCategory);
