import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Two pages: the public site at / and the content editor at /admin/.
export default defineConfig({
  plugins: [react()],
  build: { rollupOptions: { input: { main: 'index.html', admin: 'admin/index.html' } } },
});
