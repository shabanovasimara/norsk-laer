import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "./types";

const TOKEN_KEY = "norsk_token";

const readToken = () => {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
};

type AuthState = {
  token: string | null;
  user: User | null;
};

const initialState: AuthState = {
  token: readToken(),
  user: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<{ token: string; user: User }>) {
      state.token = action.payload.token;
      state.user = action.payload.user;
      localStorage.setItem(TOKEN_KEY, action.payload.token);
    },
    setUser(state, action: PayloadAction<User>) {
      state.user = action.payload;
    },
    setSavedCourses(state, action: PayloadAction<string[]>) {
      if (state.user) state.user.savedCourses = action.payload;
    },
    logout(state) {
      state.token = null;
      state.user = null;
      localStorage.removeItem(TOKEN_KEY);
    },
  },
});

export const { setCredentials, setUser, setSavedCourses, logout } = authSlice.actions;
export default authSlice.reducer;
