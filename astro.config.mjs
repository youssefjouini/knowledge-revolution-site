// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Adresse du site en ligne (Vercel) : sert aux URL canoniques, aux images Open Graph et au sitemap.
const SITE_URL = 'https://knowledge-revolution-site.vercel.app';

export default defineConfig({
  site: SITE_URL,
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
