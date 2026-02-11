import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import dashboardService from '@services/api/dashboardService';

export const fetchDashboard = createAsyncThunk('dashboard/fetch', async (role, { rejectWithValue }) => {
  try {
    const serviceMap = { admin: dashboardService.getAdminDashboard, teacher: dashboardService.getTeacherDashboard, student: dashboardService.getStudentDashboard };
    const response = await serviceMap[role]();
    return response.data;
  } catch (error) { return rejectWithValue(error?.message || 'Failed to load dashboard'); }
});

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState: { data: null, isLoading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboard.pending, (state) => { state.isLoading = true; state.error = null; })
      .addCase(fetchDashboard.fulfilled, (state, action) => { state.isLoading = false; state.data = action.payload; })
      .addCase(fetchDashboard.rejected, (state, action) => { state.isLoading = false; state.error = action.payload; });
  },
});

export default dashboardSlice.reducer;
