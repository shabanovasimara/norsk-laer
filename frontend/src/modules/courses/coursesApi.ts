import { baseApi } from "@/shared/api/baseApi";
import { setSavedCourses } from "@/modules/auth/authSlice";
import type { Course, CourseDetail, CourseQuery, Paginated } from "./types";

const toParams = (q: CourseQuery) => {
  const params: Record<string, string> = {};
  Object.entries(q).forEach(([key, value]) => {
    if (value !== undefined && value !== "" && value !== false) params[key] = String(value);
  });
  return params;
};

export const coursesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCourses: build.query<Paginated<Course>, CourseQuery>({
      query: (q) => ({ url: "/courses", params: toParams(q) }),
      providesTags: ["Courses"],
    }),
    getCourse: build.query<CourseDetail, string>({
      query: (id) => `/courses/${id}`,
      providesTags: (_r, _e, id) => [{ type: "Course", id }],
    }),
    toggleSave: build.mutation<{ saved: boolean; savedCourses: string[] }, string>({
      query: (id) => ({ url: `/courses/${id}/save`, method: "POST" }),
      invalidatesTags: (_r, _e, id) => [{ type: "Course", id }, "Library"],
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled;
        dispatch(setSavedCourses(data.savedCourses));
      },
    }),
    enroll: build.mutation<{ message: string }, string>({
      query: (id) => ({ url: `/courses/${id}/enroll`, method: "POST" }),
      invalidatesTags: (_r, _e, id) => [{ type: "Course", id }, "Library", "Me"],
    }),
    toggleLearned: build.mutation<{ learnedWords: string[] }, { courseId: string; wordId: string }>({
      query: ({ courseId, wordId }) => ({
        url: `/courses/${courseId}/words/${wordId}/learn`,
        method: "POST",
      }),
      // Optimistik yeniləmə: işarə dərhal dəyişir
      async onQueryStarted({ courseId, wordId }, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          coursesApi.util.updateQueryData("getCourse", courseId, (draft) => {
            const i = draft.learnedWords.indexOf(wordId);
            if (i >= 0) draft.learnedWords.splice(i, 1);
            else draft.learnedWords.push(wordId);
          }),
        );
        try {
          await queryFulfilled;
          dispatch(baseApi.util.invalidateTags(["Library"]));
        } catch {
          patch.undo();
        }
      },
    }),
  }),
});

export const {
  useGetCoursesQuery,
  useGetCourseQuery,
  useToggleSaveMutation,
  useEnrollMutation,
  useToggleLearnedMutation,
} = coursesApi;
