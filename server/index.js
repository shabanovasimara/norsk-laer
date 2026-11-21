import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import path from "path";

import { connectDB } from "./src/utils/db.js";
import { AuthRouter } from "./src/routes/authRoutes.js";
import { UserRouter } from "./src/routes/userRoutes.js";
import { CourseRouter } from "./src/routes/courseRoutes.js";
import { CategoryRouter } from "./src/routes/categoryRoutes.js";
import { FaqRouter } from "./src/routes/faqRoutes.js";
import { ContactRouter } from "./src/routes/contactRoutes.js";
import { StatsRouter } from "./src/routes/statsRoutes.js";
import { errorHandler, notFound } from "./src/middleware/error.js";

dotenv.config();

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Şəkillər serverdə saxlanılır: /uploads/<fayl>
app.use("/uploads", express.static(path.resolve("uploads")));

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.use("/api", AuthRouter);
app.use("/api", UserRouter);
app.use("/api", CourseRouter);
app.use("/api", CategoryRouter);
app.use("/api", FaqRouter);
app.use("/api", ContactRouter);
app.use("/api", StatsRouter);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`SERVER Connection on PORT ${PORT}`);
  });
});
