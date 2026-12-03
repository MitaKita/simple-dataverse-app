import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { powerApps } from '@microsoft/power-apps-vite'

export default defineConfig({
  plugins: [react(), powerApps()],
  server: {
    host: 'localhost',
    port: 5173,
  },
})