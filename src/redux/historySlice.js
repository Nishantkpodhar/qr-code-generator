import { createSlice } from '@reduxjs/toolkit'

const HISTORY_KEY = 'qrify-history'
const FAV_KEY = 'qrify-favorites'
const MAX = 20

const load = (key) => {
  try {
    const v = JSON.parse(localStorage.getItem(key))
    return Array.isArray(v) ? v : []
  } catch {
    return []
  }
}

/** Recent + favorites library slice (persisted to localStorage). */
const historySlice = createSlice({
  name: 'history',
  initialState: {
    items: load(HISTORY_KEY),
    favorites: load(FAV_KEY),
  },
  reducers: {
    addToHistory: (state, action) => {
      const { payload, label, typeId, details, options } = action.payload
      state.items = [
        { payload, label, typeId, details, options, createdAt: Date.now() },
        ...state.items.filter((i) => i.payload !== payload),
      ].slice(0, MAX)
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(state.items))
      } catch {
        /* noop */
      }
    },
    removeFromHistory: (state, action) => {
      state.items = state.items.filter((i) => i.payload !== action.payload)
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(state.items))
      } catch {
        /* noop */
      }
    },
    clearHistory: (state) => {
      state.items = []
      try {
        localStorage.setItem(HISTORY_KEY, '[]')
      } catch {
        /* noop */
      }
    },
    toggleFavorite: (state, action) => {
      const entry = action.payload
      const exists = state.favorites.some((i) => i.payload === entry.payload)
      state.favorites = exists
        ? state.favorites.filter((i) => i.payload !== entry.payload)
        : [{ ...entry, favoritedAt: Date.now() }, ...state.favorites].slice(0, MAX)
      try {
        localStorage.setItem(FAV_KEY, JSON.stringify(state.favorites))
      } catch {
        /* noop */
      }
    },
  },
})

export const { addToHistory, removeFromHistory, clearHistory, toggleFavorite } = historySlice.actions
export default historySlice.reducer