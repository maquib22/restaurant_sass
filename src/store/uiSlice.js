import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {},
  reducers: {
    setValue(state, { payload: { key, value } }) { state[key] = value; },
    clearValue(state, { payload: key }) { delete state[key]; },
  },
});

export const uiActions = uiSlice.actions;
export default uiSlice.reducer;
