import { Router } from "express";
import { deleteMessage, getMessages, sendMessage, updateMessage } from "../controllers/contactController.js";
import { verifyAdmin } from "../middleware/auth.js";

export const ContactRouter = Router();

ContactRouter.post("/contact", sendMessage);
ContactRouter.get("/contact", verifyAdmin, getMessages);
ContactRouter.patch("/contact/:id", verifyAdmin, updateMessage);
ContactRouter.delete("/contact/:id", verifyAdmin, deleteMessage);
