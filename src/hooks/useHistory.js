/**
 * Redux-backed history/favorites hook.
 * Keeps the v1 API surface so consuming components stay unchanged.
 */
import { useCallback, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addToHistory, removeFromHistory, clearHistory, toggleFavorite } from '../redux/historySlice'

export function useHistory() {
  const dispatch = useDispatch()
  const { items, favorites } = useSelector((s) => s.history)

  const addEntry = useCallback((entry) => dispatch(addToHistory(entry)), [dispatch])
  const removeEntry = useCallback((payload) => dispatch(removeFromHistory(payload)), [dispatch])
  const clearAll = useCallback(() => dispatch(clearHistory()), [dispatch])
  const toggleFav = useCallback((entry) => dispatch(toggleFavorite(entry)), [dispatch])

  const isFavorite = useCallback(
    (payload) => favorites.some((f) => f.payload === payload),
    [favorites],
  )

  return useMemo(
    () => ({
      history: items,
      favorites,
      addToHistory: addEntry,
      removeFromHistory: removeEntry,
      clearHistory: clearAll,
      toggleFavorite: toggleFav,
      isFavorite,
    }),
    [items, favorites, addEntry, removeEntry, clearAll, toggleFav, isFavorite],
  )
}