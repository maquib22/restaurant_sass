import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './uiSlice.js';
import restaurantReducer from './restaurantSlice.js';

export const store = configureStore({ reducer: { restaurant: restaurantReducer, ui: uiReducer } });
