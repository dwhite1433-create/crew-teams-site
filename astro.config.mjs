import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://workcrews.io',
  integrations: [sitemap({ filter: (page) => !page.includes('/thanks') })],
});
