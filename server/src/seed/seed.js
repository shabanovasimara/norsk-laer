// İstifadə: npm run seed
// Bazanı təmizləyir və başlanğıc məlumatları yazır (admin, kateqoriyalar, kurslar, FAQ)
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

import User from "../models/userModel.js";
import Category from "../models/categoryModel.js";
import Course from "../models/courseModel.js";
import Faq from "../models/faqModel.js";
import Contact from "../models/contactModel.js";
import { categories, courses, faqs } from "./data.js";

dotenv.config();

const createCover = (index, course) => {
  const [from, to] = course.color;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/>
  </linearGradient></defs>
  <rect width="800" height="500" fill="url(#g)"/>
  <circle cx="680" cy="80" r="160" fill="#ffffff" opacity="0.08"/>
  <circle cx="90" cy="460" r="120" fill="#ffffff" opacity="0.08"/>
  <text x="400" y="290" font-size="190" text-anchor="middle" dominant-baseline="middle">${course.emoji}</text>
</svg>`;
  const filename = `seed-course-${index + 1}.svg`;
  fs.writeFileSync(path.resolve("uploads", filename), svg);
  return filename;
};

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("DB CONNECT");

  await Promise.all([
    User.deleteMany({}),
    Category.deleteMany({}),
    Course.deleteMany({}),
    Faq.deleteMany({}),
    Contact.deleteMany({}),
  ]);

  const password = await bcrypt.hash("admin123", 10);
  const userPassword = await bcrypt.hash("user1234", 10);
  await User.create([
    { fullName: "Admin", email: "admin@norsk.az", password, role: "admin" },
    { fullName: "Demo İstifadəçi", email: "user@norsk.az", password: userPassword },
  ]);

  const createdCategories = await Category.insertMany(categories);
  const categoryId = Object.fromEntries(createdCategories.map((c) => [c.name, c._id]));

  await Course.insertMany(
    courses.map((course, index) => {
      const { color, emoji, category, ...rest } = course;
      void color;
      void emoji;
      return {
        ...rest,
        category: categoryId[category],
        image: createCover(index, course),
        studentsCount: Math.floor(Math.random() * 400) + 20,
      };
    })
  );

  await Faq.insertMany(faqs);

  await Contact.create({
    name: "Nigar Həsənova",
    email: "nigar@example.com",
    subject: "B2 kursları haqqında",
    message: "Salam! B2 səviyyəsi üçün yeni kurslar nə vaxt əlavə olunacaq?",
  });

  console.log("Seed tamamlandı ✅");
  console.log("Admin: admin@norsk.az / admin123");
  console.log("User:  user@norsk.az / user1234");
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
