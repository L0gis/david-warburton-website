import { site } from '../data/site';
// While the site is a draft, pages carry a noindex tag. Crawlers have to be
// able to open a page to see that tag, so nothing is blocked here.
export const GET = () => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
