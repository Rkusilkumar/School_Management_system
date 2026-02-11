import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  sidebarOpen: true,
  theme: 'light',
  isMobile: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => { state.sidebarOpen = !state.sidebarOpen; },
    setSidebarOpen: (state, action) => { state.sidebarOpen = action.payload; },
    setTheme: (state, action) => { state.theme = action.payload; },
    setIsMobile: (state, action) => { state.isMobile = action.payload; },
  },
});

export const { toggleSidebar, setSidebarOpen, setTheme, setIsMobile } = uiSlice.actions;
export default uiSlice.reducer;
