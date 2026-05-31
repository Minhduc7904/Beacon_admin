import { createSlice } from '@reduxjs/toolkit';
import type { RootState } from '@/store/store';

type AdminLayoutState = {
  isSidebarCollapsed: boolean;
  isSidebarOpen: boolean;
};

const initialState: AdminLayoutState = {
  isSidebarCollapsed: false,
  isSidebarOpen: false,
};

const adminLayoutSlice = createSlice({
  name: 'adminLayout',
  initialState,
  reducers: {
    openSidebar: (state) => {
      state.isSidebarOpen = true;
    },
    closeSidebar: (state) => {
      state.isSidebarOpen = false;
    },
    toggleSidebar: (state) => {
      state.isSidebarOpen = !state.isSidebarOpen;
    },
    toggleSidebarCollapsed: (state) => {
      state.isSidebarCollapsed = !state.isSidebarCollapsed;
    },
  },
});

export const selectIsSidebarCollapsed = (state: RootState) => state.adminLayout.isSidebarCollapsed;
export const selectIsSidebarOpen = (state: RootState) => state.adminLayout.isSidebarOpen;
export const { closeSidebar, openSidebar, toggleSidebar, toggleSidebarCollapsed } = adminLayoutSlice.actions;
export default adminLayoutSlice.reducer;
