import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import festivalReducer from './slices/festivalSlice';
import aiReducer from './slices/aiSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    festivals: festivalReducer,
    ai: aiReducer,
  },
});
