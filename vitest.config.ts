import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';
// Fix: Import fileURLToPath to define __dirname in ESM
import { fileURLToPath } from 'url';

// Fix: Define __dirname for ESM compatibility since it is not available by default in Vite's ESM environment
const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './'),
    },
  },
});