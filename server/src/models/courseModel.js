import mongoose, { Schema } from "mongoose";

export const LEVELS = ["A1", "A2", "B1", "B2", "C1"];

// Kursun içindəki söz (Bildetema-dakı kimi: şəkil/emoji + norveçcə söz + tərcümə)
const WordSchema = new Schema({
  word: { type: String, required: true, trim: true }, // norveçcə
  translation: { type: String, required: true, trim: true }, // azərbaycanca
  example: { type: String, trim: true, default: "" },
  emoji: { type: String, default: "" },
});

const CourseSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    shortDescription: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, required: true },
    image: { type: String, default: "" }, 
    level: { type: String, enum: LEVELS, required: true },
    category: { type: Schema.Types.ObjectId, ref: "Category", required: true },
    duration: { type: Number, default: 1 }, 
    isFeatured: { type: Boolean, default: false },
    isPublished: { type: Boolean, default: true },
    studentsCount: { type: Number, default: 0 },
    savesCount: { type: Number, default: 0 },
    words: [WordSchema],
  },
  { timestamps: true }
);

CourseSchema.index({ title: "text", shortDescription: "text" });

export default mongoose.model("Course", CourseSchema);
