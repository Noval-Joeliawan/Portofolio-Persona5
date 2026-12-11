import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Otomatis menggunakan '/Portofolio/' jika di-build di GitHub Actions (GitHub Pages),
// dan menggunakan '/' jika di-deploy di Vercel / Netlify / Localhost.
export default defineConfig({
  plugins: [react()],
  base: '/Portofolio-Persona5/',
  server: {
    port: 3000,
  },
});
