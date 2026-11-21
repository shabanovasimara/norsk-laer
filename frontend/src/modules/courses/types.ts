import type { Level } from "@/shared/constants/levels";
import type { Category } from "@/modules/categories/types";

export type Word = {
  _id: string;
  word: string;
  translation: string;
  example?: string;
  emoji?: string;
};

export type Course = {
  _id: string;
  title: string;
  shortDescription: string;
  description: string;
  image: string;
  level: Level;
  category: Pick<Category, "_id" | "name" | "icon"> | null;
  duration: number;
  isFeatured: boolean;
  isPublished: boolean;
  studentsCount: number;
  savesCount: number;
  wordsCount?: number;
  createdAt: string;
};

export type CourseDetail = Course & {
  words: Word[];
  wordsCount: number;
  isEnrolled: boolean;
  hasAccess: boolean;
  isSaved: boolean;
  learnedWords: string[];
};

export type CourseSort = "newest" | "popular" | "title";

export type CourseQuery = {
  search?: string;
  level?: string; // "A1,A2"
  category?: string; // "id1,id2"
  sort?: CourseSort;
  page?: number;
  limit?: number;
  featured?: boolean;
};

export type Paginated<T> = {
  data: T[];
  total: number;
  page: number;
  pages: number;
};
