import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from 'tailwindcss';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      ...tailwindcss(),
      enforce: 'pre'
    }
  ],
  server: {
    port: 4200,
  },
  build: {
    outDir: 'dist',
  },
});