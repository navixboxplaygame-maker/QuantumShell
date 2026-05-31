import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Inter', 'Segoe UI', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Cascadia Code', 'monospace']
      },
      colors: {
        void: '#07090c',
        panel: '#10141b',
        panelSoft: '#171d26',
        ember: '#ff6a3d',
        mint: '#36e0b6',
        volt: '#d7ff57',
        ice: '#9fd6ff',
        orchid: '#d786ff'
      },
      boxShadow: {
        glow: '0 0 32px rgba(54, 224, 182, 0.22)',
        ember: '0 0 36px rgba(255, 106, 61, 0.24)'
      }
    }
  },
  plugins: []
}

export default config
