import { configureStore } from "@reduxjs/toolkit";
import uiReducer from "./slices/slice";

export const store = configureStore({
  reducer: {
    ui: uiReducer,
  },
});
