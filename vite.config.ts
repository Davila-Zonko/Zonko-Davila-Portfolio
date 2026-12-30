import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Three pages: the public site at /, its French version at /fr/ and the content editor at /admin/.
export default defineConfig({
  plugins: [react()],
  build: { rollupOptions: { input: { main: 'index.html', fr: 'fr/index.html', admin: 'admin/index.html' } } },
});
