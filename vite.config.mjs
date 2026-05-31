import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const fromRoot = (...paths) => resolve(process.cwd(), ...paths)

export default defineConfig({
  base: './',
  resolve: {
    alias: {
      '@': fromRoot('src')
    }
  },
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173
  }
})
