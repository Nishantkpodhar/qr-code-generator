import { createSlice } from '@reduxjs/toolkit'

const STORAGE_KEY = 'qrify-theme'
const stored = () => {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return v === 'dark' || v === 'light' ? v : 'light'
  } catch {
    return 'light'
  }
}

/** Light/dark theme slice (persisted). */
const themeSlice = createSlice({
  name: 'theme',
  initialState: { mode: stored() },
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light'
      try {
        localStorage.setItem(STORAGE_KEY, state.mode)
      } catch {
        /* noop */
      }
    },
    setTheme: (state, action) => {
      state.mode = action.payload
      try {
        localStorage.setItem(STORAGE_KEY, action.payload)
      } catch {
        /* noop */
      }
    },
  },
})

export const { toggleTheme, setTheme } = themeSlice.actions
export default themeSlice.reducer