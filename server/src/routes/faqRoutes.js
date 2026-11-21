import { Router } from "express";
import { createFaq, deleteFaq, getFaqs, updateFaq } from "../controllers/faqController.js";
import { verifyAdmin } from "../middleware/auth.js";

export const FaqRouter = Router();

FaqRouter.get("/faq", getFaqs);
FaqRouter.post("/faq", verifyAdmin, createFaq);
FaqRouter.put("/faq/:id", verifyAdmin, updateFaq);
FaqRouter.delete("/faq/:id", verifyAdmin, deleteFaq);
