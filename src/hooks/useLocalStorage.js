/**
 * Reusable localStorage state hook.
 * Reads initial value from storage, keeps state in sync,
 * and persists on every change.
 */
import { useState, useEffect, useCallback } from 'react'
import { storage } from '../utils/storage'

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const stored = storage.get(key)
    return stored !== null ? stored : initialValue
  })

  useEffect(() => {
    storage.set(key, value)
  }, [key, value])

  const reset = useCallback(() => {
    storage.remove(key)
    setValue(initialValue)
  }, [key, initialValue])

  return [value, setValue, reset]
}