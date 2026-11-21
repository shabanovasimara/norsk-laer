import { Router } from "express";
import {
  createCourse,
  deleteCourse,
  getAdminCourse,
  getAdminCourses,
  getCourse,
  getCourses,
  updateCourse,
} from "../controllers/courseController.js";
import { enroll, toggleLearned, toggleSave } from "../controllers/userController.js";
import { optionalAuth, verifyAdmin, verifyToken } from "../middleware/auth.js";
import upload from "../middleware/upload.js";

export const CourseRouter = Router();

// Public
CourseRouter.get("/courses", getCourses);
CourseRouter.get("/courses/:id", optionalAuth, getCourse);

// İstifadəçi (login tələb olunur)
CourseRouter.post("/courses/:id/save", verifyToken, toggleSave);
CourseRouter.post("/courses/:id/enroll", verifyToken, enroll);
CourseRouter.post("/courses/:id/words/:wordId/learn", verifyToken, toggleLearned);

// Admin
CourseRouter.get("/admin/courses", verifyAdmin, getAdminCourses);
CourseRouter.get("/admin/courses/:id", verifyAdmin, getAdminCourse);
CourseRouter.post("/admin/courses", verifyAdmin, upload.single("image"), createCourse);
CourseRouter.put("/admin/courses/:id", verifyAdmin, upload.single("image"), updateCourse);
CourseRouter.delete("/admin/courses/:id", verifyAdmin, deleteCourse);
