/**
 * Safe localStorage wrapper.
 * Handles JSON serialization and graceful fallback when storage
 * is unavailable (private mode, quota exceeded, SSR).
 */

const memoryStore = new Map()

const canUseStorage = () => {
  try {
    const testKey = '__qrifly_test__'
    window.localStorage.setItem(testKey, '1')
    window.localStorage.removeItem(testKey)
    return true
  } catch {
    return false
  }
}

export const storage = {
  get(key, fallback = null) {
    try {
      if (canUseStorage()) {
        const raw = window.localStorage.getItem(key)
        return raw ? JSON.parse(raw) : fallback
      }
    } catch {
      // fall through to memory store
    }
    return memoryStore.has(key) ? memoryStore.get(key) : fallback
  },

  set(key, value) {
    try {
      if (canUseStorage()) {
        window.localStorage.setItem(key, JSON.stringify(value))
        return
      }
    } catch {
      // fall through to memory store
    }
    memoryStore.set(key, value)
  },

  remove(key) {
    try {
      if (canUseStorage()) {
        window.localStorage.removeItem(key)
        return
      }
    } catch {
      // fall through to memory store
    }
    memoryStore.delete(key)
  },
}