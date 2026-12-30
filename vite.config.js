import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // GitHub Pages serves the app from /<repository-name>/.
  base: process.env.PAGES_BASE_PATH || '/',
  plugins: [react()],
});
