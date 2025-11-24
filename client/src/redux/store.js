import { configureStore } from '@reduxjs/toolkit';
import trainerReducer from './trainersSlice.js';

export const store = configureStore({
  reducer: {
    trainers: trainerReducer,
  },
});