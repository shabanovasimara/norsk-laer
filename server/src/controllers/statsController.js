import User from "../models/userModel.js";
import Course, { LEVELS } from "../models/courseModel.js";
import Contact from "../models/contactModel.js";
import Category from "../models/categoryModel.js";

// GET /api/stats — admin dashboard üçün statistika
export const getStats = async (req, res) => {
  const start = new Date();
  start.setMonth(start.getMonth() - 5, 1);
  start.setHours(0, 0, 0, 0);

  const [users, courses, categories, unreadMessages, enrollAgg, byLevel, byMonth, topCourses] =
    await Promise.all([
      User.countDocuments(),
      Course.countDocuments(),
      Category.countDocuments(),
      Contact.countDocuments({ isRead: false }),
      User.aggregate([
        { $project: { n: { $size: "$enrollments" } } },
        { $group: { _id: null, total: { $sum: "$n" } } },
      ]),
      Course.aggregate([
        { $group: { _id: "$level", count: { $sum: 1 }, students: { $sum: "$studentsCount" } } },
      ]),
      User.aggregate([
        { $match: { createdAt: { $gte: start } } },
        {
          $group: {
            _id: { y: { $year: "$createdAt" }, m: { $month: "$createdAt" } },
            count: { $sum: 1 },
          },
        },
      ]),
      Course.find({})
        .select("title level studentsCount savesCount image")
        .sort({ studentsCount: -1 })
        .limit(5),
    ]);

  const levelMap = Object.fromEntries(byLevel.map((l) => [l._id, l]));
  const coursesByLevel = LEVELS.map((level) => ({
    level,
    courses: levelMap[level]?.count || 0,
    students: levelMap[level]?.students || 0,
  }));

  const registrations = [];
  for (let i = 0; i < 6; i++) {
    const d = new Date(start.getFullYear(), start.getMonth() + i, 1);
    const found = byMonth.find((m) => m._id.y === d.getFullYear() && m._id.m === d.getMonth() + 1);
    registrations.push({
      month: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`,
      users: found?.count || 0,
    });
  }

  res.json({
    totals: {
      users,
      courses,
      categories,
      unreadMessages,
      enrollments: enrollAgg[0]?.total || 0,
    },
    coursesByLevel,
    registrations,
    topCourses,
  });
};
