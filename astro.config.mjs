import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Vercel sets this to the production domain, including a custom one once added.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: domain ? `https://${domain}` : 'http://localhost:4321',
  integrations: [mdx(), sitemap()],
  vite: { plugins: [tailwindcss()] },
});
