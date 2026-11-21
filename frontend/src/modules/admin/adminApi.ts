import { baseApi } from "@/shared/api/baseApi";
import type { User, Role } from "@/modules/auth/types";
import type { Course, Word } from "@/modules/courses/types";
import type { Level } from "@/shared/constants/levels";

export type Stats = {
  totals: {
    users: number;
    courses: number;
    categories: number;
    unreadMessages: number;
    enrollments: number;
  };
  coursesByLevel: { level: Level; courses: number; students: number }[];
  registrations: { month: string; users: number }[];
  topCourses: Pick<Course, "_id" | "title" | "level" | "studentsCount" | "savesCount" | "image">[];
};

export type AdminCourse = Omit<Course, "category"> & {
  category: string;
  words: Word[];
};

export const adminApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getStats: build.query<Stats, void>({
      query: () => "/stats",
      providesTags: ["Stats"],
    }),

    // İstifadəçilər
    getUsers: build.query<User[], { search?: string; role?: Role | "" }>({
      query: (params) => ({ url: "/users", params }),
      providesTags: ["User"],
    }),
    updateUser: build.mutation<User, { id: string; role?: Role; isBlocked?: boolean }>({
      query: ({ id, ...body }) => ({ url: `/users/${id}`, method: "PATCH", body }),
      invalidatesTags: ["User"],
    }),
    deleteUser: build.mutation<void, string>({
      query: (id) => ({ url: `/users/${id}`, method: "DELETE" }),
      invalidatesTags: ["User", "Stats"],
    }),

    // Kurslar
    getAdminCourses: build.query<Course[], string | void>({
      query: (search) => ({ url: "/admin/courses", params: search ? { search } : {} }),
      providesTags: ["AdminCourses"],
    }),
    getAdminCourse: build.query<AdminCourse, string>({
      query: (id) => `/admin/courses/${id}`,
      providesTags: (_r, _e, id) => [{ type: "Course", id }],
    }),
    createCourse: build.mutation<Course, FormData>({
      query: (body) => ({ url: "/admin/courses", method: "POST", body }),
      invalidatesTags: ["AdminCourses", "Courses", "Category", "Stats"],
    }),
    updateCourse: build.mutation<Course, { id: string; body: FormData }>({
      query: ({ id, body }) => ({ url: `/admin/courses/${id}`, method: "PUT", body }),
      invalidatesTags: (_r, _e, { id }) => [
        "AdminCourses",
        "Courses",
        "Category",
        "Stats",
        { type: "Course", id },
      ],
    }),
    deleteCourse: build.mutation<void, string>({
      query: (id) => ({ url: `/admin/courses/${id}`, method: "DELETE" }),
      invalidatesTags: ["AdminCourses", "Courses", "Category", "Stats", "Library"],
    }),
  }),
});

export const {
  useGetStatsQuery,
  useGetUsersQuery,
  useUpdateUserMutation,
  useDeleteUserMutation,
  useGetAdminCoursesQuery,
  useGetAdminCourseQuery,
  useCreateCourseMutation,
  useUpdateCourseMutation,
  useDeleteCourseMutation,
} = adminApi;
