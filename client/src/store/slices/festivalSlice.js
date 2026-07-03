import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

const initialState = {
  festivals: [],
  isLoading: false,
  isError: false,
  isSuccess: false,
  message: '',
};

// Fetch festivals
export const fetchFestivals = createAsyncThunk(
  'festivals/fetch',
  async (_, thunkAPI) => {
    try {
      const response = await api.get('/api/festivals');
      return response.data;
    } catch (error) {
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

export const festivalSlice = createSlice({
  name: 'festivals',
  initialState,
  reducers: {
    resetFestivals: (state) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = false;
      state.message = '';
      state.festivals = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFestivals.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchFestivals.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.festivals = action.payload;
      })
      .addCase(fetchFestivals.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export const { resetFestivals } = festivalSlice.actions;
export default festivalSlice.reducer;
