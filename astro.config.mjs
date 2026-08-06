import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ramnarayan-choudhary.github.io',
  output: 'static',
  integrations: [sitemap({ filter: (page) => !page.endsWith('/cv/') })],
  build: {
    format: 'directory',
  },
  vite: {
    build: {
      cssMinify: 'lightningcss',
    },
  },
});
