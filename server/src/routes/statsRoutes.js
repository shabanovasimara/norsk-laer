import { Router } from "express";
import { getStats } from "../controllers/statsController.js";
import { verifyAdmin } from "../middleware/auth.js";

export const StatsRouter = Router();

StatsRouter.get("/stats", verifyAdmin, getStats);
