import { baseApi } from "@/shared/api/baseApi";

export type ContactMessage = {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
};

export type ContactInput = Pick<ContactMessage, "name" | "email" | "subject" | "message">;
export type MessageStatus = "all" | "unread" | "read";

export const contactApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    sendMessage: build.mutation<{ message: string }, ContactInput>({
      query: (body) => ({ url: "/contact", method: "POST", body }),
      invalidatesTags: ["Message", "Stats"],
    }),
    // Admin
    getMessages: build.query<ContactMessage[], MessageStatus>({
      query: (status) => ({ url: "/contact", params: status === "all" ? {} : { status } }),
      providesTags: ["Message"],
    }),
    markMessage: build.mutation<ContactMessage, { id: string; isRead: boolean }>({
      query: ({ id, isRead }) => ({ url: `/contact/${id}`, method: "PATCH", body: { isRead } }),
      invalidatesTags: ["Message", "Stats"],
    }),
    deleteMessage: build.mutation<void, string>({
      query: (id) => ({ url: `/contact/${id}`, method: "DELETE" }),
      invalidatesTags: ["Message", "Stats"],
    }),
  }),
});

export const {
  useSendMessageMutation,
  useGetMessagesQuery,
  useMarkMessageMutation,
  useDeleteMessageMutation,
} = contactApi;
