// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Dominio de producción: se usa para canonical, Open Graph, JSON-LD y sitemap.
export default defineConfig({
  site: 'https://dra.salasendocrino.com',
  output: 'static',
  integrations: [sitemap()],
});
