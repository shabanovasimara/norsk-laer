import mongoose from "mongoose";
import Course from "../models/courseModel.js";
import { createError } from "../utils/error.js";
import { removeUpload } from "../utils/file.js";

const PREVIEW_WORDS = 4;

const SORTS = {
  newest: { createdAt: -1 },
  popular: { studentsCount: -1 },
  title: { title: 1 },
};

const toList = (value) =>
  String(value || "")
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean);

// GET /api/courses?search=&level=A1,A2&category=id1,id2&sort=newest&page=1&limit=9&featured=true
export const getCourses = async (req, res) => {
  const { search, sort = "newest", featured } = req.query;
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 9));

  const filter = { isPublished: true };
  const levels = toList(req.query.level);
  const categories = toList(req.query.category).filter((id) =>
    mongoose.isValidObjectId(id),
  );
  if (levels.length) filter.level = { $in: levels };
  if (categories.length) filter.category = { $in: categories };
  if (featured === "true") filter.isFeatured = true;
  if (search) filter.title = { $regex: escapeRegex(search), $options: "i" };

  const [items, total] = await Promise.all([
    Course.find(filter)
      .select("-words")
      .populate("category", "name icon")
      .sort(SORTS[sort] || SORTS.newest)
      .skip((page - 1) * limit)
      .limit(limit),
    Course.countDocuments(filter),
  ]);

  res.json({ data: items, total, page, pages: Math.ceil(total / limit) || 1 });
};

const escapeRegex = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// GET /api/courses/:id  (kursa yazılmayıbsa yalnız ilk 4 söz göstərilir)
export const getCourse = async (req, res, next) => {
  const course = await Course.findById(req.params.id).populate(
    "category",
    "name icon",
  );
  if (!course || (!course.isPublished && req.user?.role !== "admin")) {
    return next(createError(404, "Course not found"));
  }

  const user = req.user;
  const enrollment = user?.enrollments.find(
    (e) => String(e.course) === String(course._id),
  );
  const hasAccess = Boolean(enrollment) || user?.role === "admin";

  const obj = course.toObject();
  obj.wordsCount = obj.words.length;
  if (!hasAccess) obj.words = obj.words.slice(0, PREVIEW_WORDS);

  res.json({
    ...obj,
    isEnrolled: Boolean(enrollment),
    hasAccess,
    isSaved: Boolean(
      user?.savedCourses.some((id) => String(id) === String(course._id)),
    ),
    learnedWords: enrollment?.learnedWords ?? [],
  });
};

// ---------- Admin ----------
export const getAdminCourses = async (req, res) => {
  const { search } = req.query;
  const filter = search
    ? { title: { $regex: escapeRegex(search), $options: "i" } }
    : {};
  const courses = await Course.find(filter)
    .select("-words")
    .populate("category", "name icon")
    .sort({ createdAt: -1 });
  res.json(courses);
};

export const getAdminCourse = async (req, res, next) => {
  const course = await Course.findById(req.params.id);
  if (!course) return next(createError(404, "Course not found"));
  res.json(course);
};

const parseBody = (body) => {
  const data = { ...body };
  if (typeof data.words === "string") {
    try {
      data.words = JSON.parse(data.words);
    } catch {
      throw createError(400, "Words must be valid JSON");
    }
  }
  ["isFeatured", "isPublished"].forEach((key) => {
    if (data[key] !== undefined)
      data[key] = data[key] === true || data[key] === "true";
  });
  if (data.duration !== undefined) data.duration = Number(data.duration);
  delete data.studentsCount;
  delete data.savesCount;
  return data;
};

export const createCourse = async (req, res) => {
  const data = parseBody(req.body);
  if (req.file) data.image = req.file.filename;
  const course = await Course.create(data);
  res.status(201).json(course);
};

export const updateCourse = async (req, res, next) => {
  const course = await Course.findById(req.params.id);
  if (!course) return next(createError(404, "Course not found"));

  const data = parseBody(req.body);
  const oldImage = course.image;
  if (req.file) data.image = req.file.filename;
  else delete data.image;

  course.set(data);
  await course.save();
  if (req.file) removeUpload(oldImage);
  res.json(course);
};

export const deleteCourse = async (req, res, next) => {
  const course = await Course.findByIdAndDelete(req.params.id);
  if (!course) return next(createError(404, "Course not found"));
  removeUpload(course.image);
  res.json({ message: "deleted" });
};
