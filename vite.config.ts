import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/chipify/projects/a2ced717-13f4-4973-a55d-567bd93650e1/preview',
  plugins: [react()],
  css: {
    // Ensure CSS is processed and injected correctly
    devSourcemap: true,
  },
  server: {
    port: 5241,
    host: true,
    strictPort: true,
    hmr: {
      // HMR will be proxied through our backend
      port: 5241,
    },
  },
})
