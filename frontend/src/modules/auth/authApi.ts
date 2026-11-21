import { baseApi } from "@/shared/api/baseApi";
import { setCredentials, setUser } from "./authSlice";
import type { AuthResponse, LoginPayload, RegisterPayload, User } from "./types";

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<AuthResponse, LoginPayload>({
      query: (body) => ({ url: "/auth/login", method: "POST", body }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled;
        dispatch(baseApi.util.resetApiState());
        dispatch(setCredentials(data));
      },
    }),
    register: build.mutation<AuthResponse, RegisterPayload>({
      query: (body) => ({ url: "/auth/register", method: "POST", body }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled;
        dispatch(baseApi.util.resetApiState());
        dispatch(setCredentials(data));
      },
    }),
    getMe: build.query<User, void>({
      query: () => "/auth/me",
      providesTags: ["Me"],
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setUser(data));
        } catch {
          /* 401 olarsa baseQuery logout edir */
        }
      },
    }),
    updateMe: build.mutation<User, { fullName?: string; currentPassword?: string; newPassword?: string }>({
      query: (body) => ({ url: "/auth/me", method: "PUT", body }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled;
        dispatch(setUser(data));
      },
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation, useGetMeQuery, useUpdateMeMutation } = authApi;
