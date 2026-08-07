import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

/** Generator microapp — exposed as a federated remote. */
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'generator',
      filename: 'remoteEntry.js',
      exposes: {
        './Generator': './src/components/QRCodeGenerator/QRCodeGenerator.jsx',
      },
      remotes: {
        generator: 'generator@http://localhost:5001/assets/remoteEntry.js',
        preview: 'preview@http://localhost:5002/assets/remoteEntry.js',
        history: 'history@http://localhost:5003/assets/remoteEntry.js',
      },
      shared: ['react', 'react-dom', 'react-redux', '@reduxjs/toolkit'],
    }),
  ],
  server: { port: 5001, strictPort: true },
  build: { target: 'esnext', modulePreload: false },
})