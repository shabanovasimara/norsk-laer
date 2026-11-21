import Category from "../models/categoryModel.js";
import Course from "../models/courseModel.js";
import { createError } from "../utils/error.js";

export const getCategories = async (req, res) => {
  const categories = await Category.find({}).sort({ name: 1 }).lean();
  const counts = await Course.aggregate([
    { $match: { isPublished: true } },
    { $group: { _id: "$category", count: { $sum: 1 } } },
  ]);
  const map = Object.fromEntries(counts.map((c) => [String(c._id), c.count]));
  res.json(categories.map((c) => ({ ...c, coursesCount: map[String(c._id)] || 0 })));
};

export const createCategory = async (req, res) => {
  const category = await Category.create(req.body);
  res.status(201).json(category);
};

export const updateCategory = async (req, res, next) => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!category) return next(createError(404, "Category not found"));
  res.json(category);
};

export const deleteCategory = async (req, res, next) => {
  const used = await Course.countDocuments({ category: req.params.id });
  if (used) return next(createError(400, "This category has courses. Move or delete them first."));
  const category = await Category.findByIdAndDelete(req.params.id);
  if (!category) return next(createError(404, "Category not found"));
  res.json({ message: "deleted" });
};
