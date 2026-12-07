import { configureStore } from '@reduxjs/toolkit';
import restaurantReducer from './restaurantSlice.js';

export const store = configureStore({ reducer: { restaurant: restaurantReducer } });
