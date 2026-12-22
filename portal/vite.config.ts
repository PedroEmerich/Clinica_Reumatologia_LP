import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base relativo e saída em ../sistema: o portal é publicado junto com a landing page,
// em <site>/sistema/, sem precisar de build no servidor
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { outDir: '../sistema', emptyOutDir: true },
})
