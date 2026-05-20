import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// En `npm run dev` usar '/' evita rutas relativas que a veces rompen la carga de módulos (p. ej. OneDrive/Edge).
// En `npm run build` mantener './' para poder servir `dist/` desde una subcarpeta o abrir estático sin raíz fija.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'serve' ? '/' : './',
  // Carpetas sincronizadas (p. ej. OneDrive) a veces no disparan el watcher; el polling evita servir estado obsoleto.
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: false,
    open: true,
    watch: { usePolling: true, interval: 800 },
  },
}))
