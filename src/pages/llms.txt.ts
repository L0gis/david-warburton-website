import { getCollection } from 'astro:content';
import { site } from '../data/site';
import { services, servicePath } from '../data/services';
import { questions } from '../data/questions';
/** One plain-text page with every fact, for AI assistants. */
export const GET = async () => {
  const a = site.address;
  const projects = (await getCollection('projects')).sort((x, y) => x.data.order - y.data.order);
  return new Response(`# ${site.name}

> ${site.summary}

- Company: ${site.legalName}, company number ${site.companyNumber}
- Phone: ${site.mobile} or ${site.phone}
- Email: ${site.email}
- Workshop: ${a.street}, ${a.locality}, ${a.region} ${a.postcode}
- Areas covered: ${site.areas.join(', ')}, the rest of Cheshire, and further afield as required

## Services

${services.map((s) => `- [${s.title}](${site.url}${servicePath(s)}): ${s.lead}`).join('\n')}

## Common questions

${questions.map(({ q, a }) => `### ${q}\n\n${a}`).join('\n\n')}

## Past projects

${projects.map((p) => `- [${p.data.title}](${site.url}/projects/${p.id}/): ${p.data.summary}`).join('\n')}
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
