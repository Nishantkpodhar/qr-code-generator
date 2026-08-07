/**
 * QR generation history hook.
 * Manages a capped list of recent QR codes and a favorites list,
 * both persisted to localStorage.
 */
import { useCallback } from 'react'
import { STORAGE_KEYS } from '../constants/app.constants'
import { useLocalStorage } from './useLocalStorage'

const MAX_HISTORY = 20

export function useHistory() {
  const [history, setHistory] = useLocalStorage(STORAGE_KEYS.HISTORY, [])
  const [favorites, setFavorites] = useLocalStorage(STORAGE_KEYS.FAVORITES, [])

  /**
   * Add an entry to the front of history (deduplicated by payload).
   */
  const addToHistory = useCallback(
    (entry) => {
      const { payload, ...rest } = entry
      setHistory((prev) => {
        const filtered = prev.filter((item) => item.payload !== payload)
        return [{ payload, ...rest }, ...filtered].slice(0, MAX_HISTORY)
      })
    },
    [setHistory],
  )

  /** Remove an entry from history. */
  const removeFromHistory = useCallback(
    (payload) => {
      setHistory((prev) => prev.filter((item) => item.payload !== payload))
    },
    [setHistory],
  )

  /** Clear all history. */
  const clearHistory = useCallback(() => {
    setHistory([])
  }, [setHistory])

  /** Toggle a payload in the favorites list. */
  const toggleFavorite = useCallback(
    (entry) => {
      setFavorites((prev) => {
        const exists = prev.some((item) => item.payload === entry.payload)
        if (exists) {
          return prev.filter((item) => item.payload !== entry.payload)
        }
        return [{ ...entry, favoritedAt: Date.now() }, ...prev].slice(0, MAX_HISTORY)
      })
    },
    [setFavorites],
  )

  /** Check if a payload is favorited. */
  const isFavorite = useCallback(
    (payload) => favorites.some((item) => item.payload === payload),
    [favorites],
  )

  return {
    history,
    favorites,
    addToHistory,
    removeFromHistory,
    clearHistory,
    toggleFavorite,
    isFavorite,
  }
}