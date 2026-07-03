import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

const initialState = {
  festivalResult: null,
  marketingResult: null,
  strategyResult: null,
  selectedFestival: null,
  isLoading: false,
  error: null,
};

// ── Festival Strategy ─────────────────────────────────────────────
export const generateFestivalStrategy = createAsyncThunk(
  'ai/festivalStrategy',
  async ({ festivalName }, thunkAPI) => {
    try {
      const { data } = await api.post('/api/ai/festival-strategy', { festivalName });
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message || 'Failed to generate festival strategy'
      );
    }
  }
);

// ── Marketing Content ─────────────────────────────────────────────
export const generateMarketing = createAsyncThunk(
  'ai/marketing',
  async ({ product, festival, offer, targetAudience }, thunkAPI) => {
    try {
      const { data } = await api.post('/api/ai/marketing', { product, festival, offer, targetAudience });
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message || 'Failed to generate marketing content'
      );
    }
  }
);

// ── Sales Strategy ────────────────────────────────────────────────
export const generateStrategy = createAsyncThunk(
  'ai/salesStrategy',
  async ({ businessType, location, product, targetCustomers, priceRange }, thunkAPI) => {
    try {
      const { data } = await api.post('/api/ai/sales-strategy', {
        businessType, location, product, targetCustomers, priceRange,
      });
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message || 'Failed to generate strategy'
      );
    }
  }
);

// ── Slice ─────────────────────────────────────────────────────────
const aiSlice = createSlice({
  name: 'ai',
  initialState,
  reducers: {
    setSelectedFestival: (state, action) => {
      state.selectedFestival = action.payload;
      state.festivalResult = null;
      state.error = null;
    },
    clearAiResults: (state) => {
      state.festivalResult = null;
      state.marketingResult = null;
      state.strategyResult = null;
      state.error = null;
    },
    setFestivalResult: (state, action) => {
      state.festivalResult = action.payload;
    },
    setStrategyResult: (state, action) => {
      state.strategyResult = action.payload;
    },
    setMarketingResult: (state, action) => {
      state.marketingResult = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Festival Strategy
      .addCase(generateFestivalStrategy.pending, (state) => {
        state.isLoading = true; state.error = null; state.festivalResult = null;
      })
      .addCase(generateFestivalStrategy.fulfilled, (state, action) => {
        state.isLoading = false; state.festivalResult = action.payload;
      })
      .addCase(generateFestivalStrategy.rejected, (state, action) => {
        state.isLoading = false; state.error = action.payload;
      })

      // Marketing Content
      .addCase(generateMarketing.pending, (state) => {
        state.isLoading = true; state.error = null; state.marketingResult = null;
      })
      .addCase(generateMarketing.fulfilled, (state, action) => {
        state.isLoading = false; state.marketingResult = action.payload;
      })
      .addCase(generateMarketing.rejected, (state, action) => {
        state.isLoading = false; state.error = action.payload;
      })

      // Sales Strategy
      .addCase(generateStrategy.pending, (state) => {
        state.isLoading = true; state.error = null; state.strategyResult = null;
      })
      .addCase(generateStrategy.fulfilled, (state, action) => {
        state.isLoading = false; state.strategyResult = action.payload;
      })
      .addCase(generateStrategy.rejected, (state, action) => {
        state.isLoading = false; state.error = action.payload;
      });
  },
});

export const { setSelectedFestival, clearAiResults, setFestivalResult, setStrategyResult, setMarketingResult } = aiSlice.actions;
export default aiSlice.reducer;
