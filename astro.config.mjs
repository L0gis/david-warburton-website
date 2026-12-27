import { writeFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import { site } from './src/data/site.ts';
import { htaccess } from './src/data/htaccess.ts';

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  integrations: [
    {
      name: 'htaccess',
      hooks: {
        'astro:build:done': ({ dir }) => writeFile(new URL('.htaccess', dir), htaccess),
      },
    },
  ],
});
