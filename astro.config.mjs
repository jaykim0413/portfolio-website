import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // The address search engines and link previews use. jaywkim.dev redirects here.
  site: 'https://www.jaywkim.dev',
  integrations: [mdx(), sitemap()],
  vite: { plugins: [tailwindcss()] },
});
