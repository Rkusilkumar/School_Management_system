import { configureStore } from '@reduxjs/toolkit';
import authReducer from '@features/auth/slices/authSlice';
import studentReducer from '@features/students/slices/studentSlice';
import teacherReducer from '@features/teachers/slices/teacherSlice';
import dashboardReducer from '@features/dashboard/slices/dashboardSlice';
import uiReducer from './uiSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    students: studentReducer,
    teachers: teacherReducer,
    dashboard: dashboardReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['auth/setUser'],
      },
    }),
  devTools: import.meta.env.DEV,
});
