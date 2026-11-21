export type Role = "user" | "admin";

export type User = {
  _id: string;
  fullName: string;
  email: string;
  avatar?: string;
  role: Role;
  isBlocked: boolean;
  savedCourses: string[];
  enrollments: { course: string; learnedWords: string[]; enrolledAt: string }[];
  createdAt: string;
};

export type AuthResponse = {
  message: string;
  token: string;
  user: User;
};

export type LoginPayload = { email: string; password: string };
export type RegisterPayload = { fullName: string; email: string; password: string };
