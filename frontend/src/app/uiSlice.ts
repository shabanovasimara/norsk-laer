import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type ViewMode = "grid" | "list";

const UI_KEY = "norsk_ui";

type UiState = {
  viewMode: ViewMode; // kurs və söz siyahılarının görünüşü (Bildetema-dakı kimi)
  showWritten: boolean; // "Yazılı sözləri göstər"
};

const defaults: UiState = { viewMode: "grid", showWritten: true };

const load = (): UiState => {
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(UI_KEY) || "{}") };
  } catch {
    return defaults;
  }
};

const save = (state: UiState) => {
  try {
    localStorage.setItem(UI_KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
};

const uiSlice = createSlice({
  name: "ui",
  initialState: load(),
  reducers: {
    setViewMode(state, action: PayloadAction<ViewMode>) {
      state.viewMode = action.payload;
      save(state);
    },
    setShowWritten(state, action: PayloadAction<boolean>) {
      state.showWritten = action.payload;
      save(state);
    },
  },
});

export const { setViewMode, setShowWritten } = uiSlice.actions;
export default uiSlice.reducer;
