/**
 * Centralized Axios instance.
 * Configured for future API integration (analytics, QR storage, etc).
 */
import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15_000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor — attach auth token when available
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('qrifly-token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

// Response interceptor — normalize errors for consistent UI handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ??
      error.response?.data?.error ??
      (error.code === 'ECONNABORTED' ? 'Request timed out. Please try again.' : error.message ?? 'Network error')
    return Promise.reject(new Error(message))
  },
)

export default apiClient