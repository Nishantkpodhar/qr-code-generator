import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Manual chunk splitting for better performance & caching
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'qr-core': ['react-qr-code', 'html-to-image'],
          'ui': ['react-icons', 'react-hot-toast'],
          'http': ['axios'],
        },
      },
    },
    // Chunk size warning threshold (QR libs are naturally larger)
    chunkSizeWarningLimit: 700,
  },
  server: {
    port: 5173,
    open: true,
  },
})