import { baseApi } from "@/shared/api/baseApi";

export type Faq = {
  _id: string;
  question: string;
  answer: string;
  order: number;
};

type FaqInput = Pick<Faq, "question" | "answer" | "order">;

export const faqApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getFaqs: build.query<Faq[], void>({
      query: () => "/faq",
      providesTags: ["Faq"],
    }),
    createFaq: build.mutation<Faq, FaqInput>({
      query: (body) => ({ url: "/faq", method: "POST", body }),
      invalidatesTags: ["Faq"],
    }),
    updateFaq: build.mutation<Faq, FaqInput & { id: string }>({
      query: ({ id, ...body }) => ({ url: `/faq/${id}`, method: "PUT", body }),
      invalidatesTags: ["Faq"],
    }),
    deleteFaq: build.mutation<void, string>({
      query: (id) => ({ url: `/faq/${id}`, method: "DELETE" }),
      invalidatesTags: ["Faq"],
    }),
  }),
});

export const { useGetFaqsQuery, useCreateFaqMutation, useUpdateFaqMutation, useDeleteFaqMutation } =
  faqApi;
