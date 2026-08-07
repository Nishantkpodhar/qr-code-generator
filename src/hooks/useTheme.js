/**
 * Theme management hook.
 * Persists the selected theme to localStorage and applies it to the DOM.
 * Falls back to the user's system color scheme preference.
 */
import { useEffect, useState, useCallback } from 'react'
import { STORAGE_KEYS } from '../constants/app.constants'
import { storage } from '../utils/storage'

const getSystemTheme = () =>
  window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    const saved = storage.get(STORAGE_KEYS.THEME)
    return saved ?? getSystemTheme()
  })

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme', theme)
    storage.set(STORAGE_KEYS.THEME, theme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }, [])

  return { theme, toggleTheme }
}