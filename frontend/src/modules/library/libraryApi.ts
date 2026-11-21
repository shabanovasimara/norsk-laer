import { baseApi } from "@/shared/api/baseApi";
import type { Course } from "@/modules/courses/types";

export type Enrollment = {
  course: Course;
  learned: number;
  total: number;
  progress: number;
  enrolledAt: string;
};

export type Library = {
  saved: Course[];
  enrolled: Enrollment[];
};

export const libraryApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getLibrary: build.query<Library, void>({
      query: () => "/me/library",
      providesTags: ["Library"],
    }),
  }),
});

export const { useGetLibraryQuery } = libraryApi;
