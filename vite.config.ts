import {defineConfig} from 'vite';

export default defineConfig({
  base: '/', // Correct for npucsctt.github.io user page
  server: {
    port: 3000,
    host: '0.0.0.0',
    hmr: false,
  },
});
