import { resolve } from 'node:path'
import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import react from '@vitejs/plugin-react'

const fromRoot = (...paths) => resolve(process.cwd(), ...paths)

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()],
    build: {
      outDir: 'dist/main',
      lib: {
        entry: fromRoot('electron/main.ts'),
        formats: ['cjs']
      }
    }
  },
  preload: {
    plugins: [externalizeDepsPlugin()],
    build: {
      outDir: 'dist/preload',
      lib: {
        entry: fromRoot('electron/preload.ts'),
        formats: ['cjs']
      }
    }
  },
  renderer: {
    root: '.',
    base: './',
    resolve: {
      alias: {
        '@': fromRoot('src')
      }
    },
    plugins: [react()],
    build: {
      rollupOptions: {
        input: fromRoot('index.html')
      }
    },
    server: {
      host: '127.0.0.1',
      port: 5173
    }
  }
})
