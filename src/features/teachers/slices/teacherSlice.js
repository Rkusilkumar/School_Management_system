import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import teacherService from '@services/api/teacherService';
import toast from 'react-hot-toast';

export const fetchTeachers = createAsyncThunk('teachers/fetchAll', async (params, { rejectWithValue }) => {
  try { const response = await teacherService.getAll(params); return response.data; }
  catch (error) { return rejectWithValue(error?.message || 'Failed to fetch teachers'); }
});

export const fetchTeacherById = createAsyncThunk('teachers/fetchById', async (id, { rejectWithValue }) => {
  try { const response = await teacherService.getById(id); return response.data; }
  catch (error) { return rejectWithValue(error?.message || 'Failed to fetch teacher'); }
});

export const createTeacher = createAsyncThunk('teachers/create', async (data, { rejectWithValue }) => {
  try { const response = await teacherService.create(data); toast.success('Teacher created successfully'); return response.data; }
  catch (error) { return rejectWithValue(error?.message || 'Failed to create teacher'); }
});

export const updateTeacher = createAsyncThunk('teachers/update', async ({ id, data }, { rejectWithValue }) => {
  try { const response = await teacherService.update(id, data); toast.success('Teacher updated successfully'); return response.data; }
  catch (error) { return rejectWithValue(error?.message || 'Failed to update teacher'); }
});

export const deleteTeacher = createAsyncThunk('teachers/delete', async (id, { rejectWithValue }) => {
  try { await teacherService.delete(id); toast.success('Teacher deleted'); return id; }
  catch (error) { return rejectWithValue(error?.message || 'Failed to delete teacher'); }
});

const teacherSlice = createSlice({
  name: 'teachers',
  initialState: { list: [], selected: null, pagination: { page: 1, limit: 10, total: 0 }, isLoading: false, error: null },
  reducers: {
    clearSelectedTeacher: (state) => { state.selected = null; },
    setTeacherPage: (state, action) => { state.pagination.page = action.payload; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTeachers.pending, (state) => { state.isLoading = true; })
      .addCase(fetchTeachers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.list = action.payload.teachers || action.payload;
        if (action.payload.pagination) state.pagination = { ...state.pagination, ...action.payload.pagination };
      })
      .addCase(fetchTeachers.rejected, (state, action) => { state.isLoading = false; state.error = action.payload; })
      .addCase(fetchTeacherById.fulfilled, (state, action) => { state.selected = action.payload; })
      .addCase(createTeacher.fulfilled, (state, action) => { state.list.unshift(action.payload); })
      .addCase(updateTeacher.fulfilled, (state, action) => {
        const idx = state.list.findIndex((t) => t.id === action.payload.id);
        if (idx !== -1) state.list[idx] = action.payload;
        if (state.selected?.id === action.payload.id) state.selected = action.payload;
      })
      .addCase(deleteTeacher.fulfilled, (state, action) => { state.list = state.list.filter((t) => t.id !== action.payload); });
  },
});

export const { clearSelectedTeacher, setTeacherPage } = teacherSlice.actions;
export default teacherSlice.reducer;
