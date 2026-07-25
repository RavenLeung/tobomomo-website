import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: '.',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        menu: resolve(__dirname, 'menu.html'),
        order: resolve(__dirname, 'order.html'),
        visit: resolve(__dirname, 'visit.html'),
        about: resolve(__dirname, 'about.html'),
      },
    },
  },
  server: {
    port: 3001,
    open: false,
  },
});
