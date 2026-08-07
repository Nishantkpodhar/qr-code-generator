/**
 * QR code API service.
 * Currently the app generates QR codes entirely client-side.
 * This service provides a clean integration point for future
 * backend features: history sync, short links, analytics, etc.
 */
import apiClient from './axios'

export const qrApi = {
  /**
   * Create a short URL for a QR payload (future feature).
   */
  async createShortUrl(payload) {
    const { data } = await apiClient.post('/shorten', { payload })
    return data
  },

  /**
   * Fetch user's saved QR history from backend (future feature).
   */
  async getHistory() {
    const { data } = await apiClient.get('/history')
    return data
  },

  /**
   * Save a QR code to the backend (future feature).
   */
  async saveQr(item) {
    const { data } = await apiClient.post('/qr', item)
    return data
  },

  /**
   * Delete a saved QR (future feature).
   */
  async deleteQr(id) {
    const { data } = await apiClient.delete(`/qr/${id}`)
    return data
  },
}

export default qrApi