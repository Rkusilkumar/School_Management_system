import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import authService from '@services/api/authService';
import { setToken, removeToken } from '@utils/token';
import toast from 'react-hot-toast';

export const loginUser = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    const response = await authService.login(credentials);
    setToken(response.data.token);
    toast.success('Login successful!');
    return response.data;
  } catch (error) {
    return rejectWithValue(error?.message || 'Login failed');
  }
});

export const fetchCurrentUser = createAsyncThunk('auth/fetchMe', async (_, { rejectWithValue }) => {
  try {
    const response = await authService.getMe();
    return response.data;
  } catch (error) {
    removeToken();
    return rejectWithValue(error?.message || 'Session expired');
  }
});

export const logoutUser = createAsyncThunk('auth/logout', async () => {
  try { await authService.logout(); } catch {} finally { removeToken(); }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    isAuthenticated: false,
    isLoading: false,
    isInitializing: true,
    error: null,
  },
  reducers: {
    clearError: (state) => { state.error = null; },
    setUser: (state, action) => { state.user = action.payload; state.isAuthenticated = true; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => { state.isLoading = true; state.error = null; })
      .addCase(loginUser.fulfilled, (state, action) => { state.isLoading = false; state.user = action.payload.user; state.isAuthenticated = true; })
      .addCase(loginUser.rejected, (state, action) => { state.isLoading = false; state.error = action.payload; })
      .addCase(fetchCurrentUser.pending, (state) => { state.isInitializing = true; })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => { state.isInitializing = false; state.user = action.payload; state.isAuthenticated = true; })
      .addCase(fetchCurrentUser.rejected, (state) => { state.isInitializing = false; state.user = null; state.isAuthenticated = false; })
      .addCase(logoutUser.fulfilled, (state) => { state.user = null; state.isAuthenticated = false; });
  },
});

export const { clearError, setUser } = authSlice.actions;
export default authSlice.reducer;
