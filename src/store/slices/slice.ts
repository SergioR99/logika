import { createSlice } from "@reduxjs/toolkit";

interface UIState {
  isAdminAddOpen: boolean;
}

const initialState: UIState = {
  isAdminAddOpen: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    openAdminAddModal: (state: { isAdminAddOpen: boolean; }) => {
      state.isAdminAddOpen = true;
    },
    closeAdminAddModal: (state: { isAdminAddOpen: boolean; }) => {
      state.isAdminAddOpen = false;
    },
  },
});

export const {
  openAdminAddModal,
  closeAdminAddModal,
} = uiSlice.actions;

export default uiSlice.reducer;
