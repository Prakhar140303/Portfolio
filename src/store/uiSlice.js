import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    activeSection: 'home',
    theme: 'day',
  },
  reducers: {
    setActiveSection: (state, action) => {
      state.activeSection = action.payload;
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'day' ? 'night' : 'day';
    },
  },
});

export const { setActiveSection, toggleTheme } = uiSlice.actions;
export default uiSlice.reducer;
