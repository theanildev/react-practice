import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Standard Vite configuration for a React (JavaScript) project
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
  },
});
