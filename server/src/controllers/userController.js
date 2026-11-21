import User from "../models/userModel.js";
import Course from "../models/courseModel.js";
import { createError } from "../utils/error.js";

export const getUsers = async (req, res) => {
  const { search = "", role } = req.query;
  const filter = {};
  if (search) {
    filter.$or = [
      { fullName: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
    ];
  }
  if (role) filter.role = role;
  const users = await User.find(filter).sort({ createdAt: -1 });
  res.json(users);
};

export const updateUser = async (req, res, next) => {
  const { role, isBlocked } = req.body;
  if (String(req.user._id) === req.params.id) {
    return next(createError(400, "You cannot change your own account here"));
  }
  const update = {};
  if (role !== undefined) update.role = role;
  if (isBlocked !== undefined) update.isBlocked = isBlocked;
  const user = await User.findByIdAndUpdate(req.params.id, update, {
    new: true,
    runValidators: true,
  });
  if (!user) return next(createError(404, "User not found"));
  res.json(user);
};

export const deleteUser = async (req, res, next) => {
  if (String(req.user._id) === req.params.id) {
    return next(createError(400, "You cannot delete yourself"));
  }
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return next(createError(404, "User not found"));
  res.json({ message: "deleted" });
};

export const getMyLibrary = async (req, res) => {
  const user = await User.findById(req.user._id)
    .populate({
      path: "savedCourses",
      populate: { path: "category", select: "name icon" },
    })
    .populate({
      path: "enrollments.course",
      populate: { path: "category", select: "name icon" },
    });

  const saved = user.savedCourses.filter(Boolean).map((c) => withoutWords(c));
  const enrolled = user.enrollments
    .filter((e) => e.course)
    .map((e) => ({
      course: withoutWords(e.course),
      learned: e.learnedWords.length,
      total: e.course.words.length,
      progress: e.course.words.length
        ? Math.round((e.learnedWords.length / e.course.words.length) * 100)
        : 0,
      enrolledAt: e.enrolledAt,
    }));

  res.json({ saved, enrolled });
};

const withoutWords = (course) => {
  const obj = course.toObject();
  obj.wordsCount = obj.words?.length ?? 0;
  delete obj.words;
  return obj;
};

export const toggleSave = async (req, res, next) => {
  const course = await Course.findById(req.params.id);
  if (!course) return next(createError(404, "Course not found"));

  const user = req.user;
  const index = user.savedCourses.findIndex(
    (id) => String(id) === String(course._id),
  );
  let saved;
  if (index >= 0) {
    user.savedCourses.splice(index, 1);
    course.savesCount = Math.max(0, course.savesCount - 1);
    saved = false;
  } else {
    user.savedCourses.push(course._id);
    course.savesCount += 1;
    saved = true;
  }
  await Promise.all([user.save(), course.save()]);
  res.json({ saved, savedCourses: user.savedCourses });
};

export const enroll = async (req, res, next) => {
  const course = await Course.findById(req.params.id);
  if (!course || !course.isPublished)
    return next(createError(404, "Course not found"));

  const user = req.user;
  const already = user.enrollments.some(
    (e) => String(e.course) === String(course._id),
  );
  if (!already) {
    user.enrollments.push({ course: course._id });
    course.studentsCount += 1;
    await Promise.all([user.save(), course.save()]);
  }
  res.json({ message: "enrolled" });
};

export const toggleLearned = async (req, res, next) => {
  const { id, wordId } = req.params;
  const enrollment = req.user.enrollments.find((e) => String(e.course) === id);
  if (!enrollment) return next(createError(403, "Please enroll first"));

  const index = enrollment.learnedWords.findIndex((w) => String(w) === wordId);
  if (index >= 0) enrollment.learnedWords.splice(index, 1);
  else enrollment.learnedWords.push(wordId);
  await req.user.save();
  res.json({ learnedWords: enrollment.learnedWords });
};
