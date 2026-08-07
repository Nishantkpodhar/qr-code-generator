/**
 * Debounce hook.
 * Delays updating the returned value until `delay` ms after
 * the latest change — used to avoid regenerating the QR on
 * every keystroke.
 */
import { useState, useEffect } from 'react'

export function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}