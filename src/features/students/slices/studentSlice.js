import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import studentService from '@services/api/studentService';
import toast from 'react-hot-toast';

export const fetchStudents = createAsyncThunk('students/fetchAll', async (params, { rejectWithValue }) => {
  try { const response = await studentService.getAll(params); return response.data; }
  catch (error) { return rejectWithValue(error?.message || 'Failed to fetch students'); }
});

export const fetchStudentById = createAsyncThunk('students/fetchById', async (id, { rejectWithValue }) => {
  try { const response = await studentService.getById(id); return response.data; }
  catch (error) { return rejectWithValue(error?.message || 'Failed to fetch student'); }
});

export const createStudent = createAsyncThunk('students/create', async (data, { rejectWithValue }) => {
  try { const response = await studentService.create(data); toast.success('Student created successfully'); return response.data; }
  catch (error) { return rejectWithValue(error?.message || 'Failed to create student'); }
});

export const updateStudent = createAsyncThunk('students/update', async ({ id, data }, { rejectWithValue }) => {
  try { const response = await studentService.update(id, data); toast.success('Student updated successfully'); return response.data; }
  catch (error) { return rejectWithValue(error?.message || 'Failed to update student'); }
});

export const deleteStudent = createAsyncThunk('students/delete', async (id, { rejectWithValue }) => {
  try { await studentService.delete(id); toast.success('Student deleted'); return id; }
  catch (error) { return rejectWithValue(error?.message || 'Failed to delete student'); }
});

const studentSlice = createSlice({
  name: 'students',
  initialState: {
    list: [],
    selected: null,
    pagination: { page: 1, limit: 10, total: 0 },
    isLoading: false,
    error: null,
  },
  reducers: {
    clearSelected: (state) => { state.selected = null; },
    setPage: (state, action) => { state.pagination.page = action.payload; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => { state.isLoading = true; })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.isLoading = false;
        state.list = action.payload.students || action.payload;
        if (action.payload.pagination) state.pagination = { ...state.pagination, ...action.payload.pagination };
      })
      .addCase(fetchStudents.rejected, (state, action) => { state.isLoading = false; state.error = action.payload; })
      .addCase(fetchStudentById.fulfilled, (state, action) => { state.selected = action.payload; })
      .addCase(createStudent.fulfilled, (state, action) => { state.list.unshift(action.payload); })
      .addCase(updateStudent.fulfilled, (state, action) => {
        const idx = state.list.findIndex((s) => s.id === action.payload.id);
        if (idx !== -1) state.list[idx] = action.payload;
        if (state.selected?.id === action.payload.id) state.selected = action.payload;
      })
      .addCase(deleteStudent.fulfilled, (state, action) => {
        state.list = state.list.filter((s) => s.id !== action.payload);
      });
  },
});

export const { clearSelected, setPage } = studentSlice.actions;
export default studentSlice.reducer;
