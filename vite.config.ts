import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
// Fix: Import fileURLToPath to define __dirname in ESM
import { fileURLToPath } from 'url';

// Fix: Define __dirname for ESM compatibility since it is not available by default in Vite's ESM environment
const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  envPrefix: 'VITE_',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './'),
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          charts: ['recharts'],
          icons: ['lucide-react'],
        },
      },
    },
  },
});