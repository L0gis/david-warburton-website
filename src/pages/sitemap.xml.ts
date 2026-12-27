import { getCollection } from 'astro:content';
import { site } from '../data/site';
import { services, servicePath } from '../data/services';
export const GET = async () => {
  const paths = [
    '/', '/about/', '/services/', ...services.map(servicePath), '/projects/',
    ...(await getCollection('projects')).map((p) => `/projects/${p.id}/`),
    '/reviews/', '/questions/', '/contact-us/', '/privacy-statement/',
  ];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `<url><loc>${site.url}${p}</loc></url>`).join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
