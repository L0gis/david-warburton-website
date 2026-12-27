import { readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import { site } from './src/data/site.ts';
import { htaccess } from './src/data/htaccess.ts';

/** `npm run build:github` makes the temporary preview for GitHub Pages in
 *  docs/. It lives in a subfolder of l0gis.github.io and cannot run PHP. */
const github = process.env.TARGET === 'github';
const base = '/david-warburton-website';

/** Pages link to each other from the root ("/services/"). In the preview
 *  every such link needs the subfolder in front. */
async function addBase(dir) {
  for (const name of await readdir(dir, { recursive: true })) {
    if (!name.endsWith('.html')) continue;
    const file = new URL(name, dir);
    const html = await readFile(file, 'utf8');
    await writeFile(file, html.replace(/ href="\/(?!david-warburton-website\/)/g, ` href="${base}/`));
  }
}

export default defineConfig({
  site: github ? 'https://l0gis.github.io' : site.url,
  trailingSlash: 'always',
  ...(github && { base, outDir: './docs' }),
  integrations: [
    {
      name: 'finish-for-host',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          if (!github) return writeFile(new URL('.htaccess', dir), htaccess);
          await addBase(dir);
          await rm(new URL('enquiry.php', dir));
          // Without this file GitHub leaves out folders that start with "_".
          await writeFile(new URL('.nojekyll', dir), '');
        },
      },
    },
  ],
});
