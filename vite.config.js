import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

/** Host shell — consumes generator, preview, history remotes. */
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'host',
      remotes: {
        generator: 'generator@http://localhost:5001/assets/remoteEntry.js',
        preview: 'preview@http://localhost:5002/assets/remoteEntry.js',
        history: 'history@http://localhost:5003/assets/remoteEntry.js',
      },
      shared: ['react', 'react-dom', 'react-redux', '@reduxjs/toolkit'],
    }),
  ],
  server: { port: 5000, strictPort: true },
  build: { target: 'esnext', modulePreload: false },
})