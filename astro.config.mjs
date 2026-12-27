import { defineConfig } from 'astro/config';
import { site } from './src/data/site.ts';
import { redirects } from './src/data/redirects.ts';

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  redirects,
  build: { inlineStylesheets: 'auto' },
});
