# David Warburton French Polishing

Website for David Warburton, French polisher, Macclesfield. A static site built with [Astro](https://astro.build): no database, no cookies and almost no JavaScript.

```sh
npm install
npm run dev      # preview at http://localhost:4321
npm run build    # finished site in dist/
```

## Changing the content

| To change | Edit |
| --- | --- |
| Phone, email, address, towns | `src/data/site.ts` |
| Services | `src/data/services.ts` |
| Reviews | `src/data/reviews.ts` |
| Common questions | `src/data/questions.ts` |

Each fact is stored once. The pages, the structured data for search engines and `/llms.txt` for AI assistants all read from these files.

### Adding a project

1. Put a before and an after photo in `src/content/projects/photos/`. Remove location data from phone photos first, because this repository is public.
2. Copy any file in `src/content/projects/`, rename it and change the details. The file name becomes the page address.

Projects are sorted by `order`, lowest first. Photos are resized automatically.

## Putting it on IONOS

See [IONOS.md](IONOS.md). `npm run build` also writes `.htaccess`, with the redirects from `src/data/redirects.ts`. The enquiry form is handled by `public/enquiry.php`, which needs PHP 8.1 or newer.

## GitHub Pages preview

`npm run build:github` rebuilds the preview in `docs/`, which GitHub Pages serves. Run it and commit `docs/` after each content change. Do not edit files in `docs/` by hand. Delete the folder once the site is on IONOS.

## Before launch

See [CONTENT-TO-CONFIRM.md](CONTENT-TO-CONFIRM.md).
