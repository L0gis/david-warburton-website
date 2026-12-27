import { getCollection } from 'astro:content';
import { site } from '../data/site';
import { services, servicePath } from '../data/services';
import { reviews } from '../data/reviews';
import { questions } from '../data/questions';
/** One plain-text page with every fact, for AI assistants. */
export const GET = async () => {
  const a = site.address;
  const projects = (await getCollection('projects')).sort((x, y) => x.data.order - y.data.order);
  return new Response(`# ${site.name}, French polishers in Macclesfield, Cheshire

> ${site.summary}

- Company: ${site.legalName}, company number ${site.companyNumber}
- Phone: ${site.mobile} or ${site.phone}
- Email: ${site.email}
- Workshop: ${a.street}, ${a.locality}, ${a.region} ${a.postcode}
- Experience: over 30 years
- Insurance: public liability cover up to £1,000,000
- Areas covered: ${site.areas.join(', ')}, the rest of Cheshire, and further afield as required

## Services

${services.map((s) => `### [${s.title}](${site.url}${servicePath(s)})\n\n${s.lead}\n\n${s.body.map((b) => `${b.heading}: ${[...b.text, (b.list ?? []).join('; ')].filter(Boolean).join(' ')}`).join('\n\n')}`).join('\n\n')}

## Common questions

${questions.flatMap((g) => g.items).map(({ q, a }) => `### ${q}\n\n${a}`).join('\n\n')}

## Past projects

${projects.map((p) => `- [${p.data.title}](${site.url}/projects/${p.id}/): ${p.data.summary} (${p.data.year})`).join('\n')}

## Customer reviews on Yell

${reviews.map((r) => `> ${r.text}\n> ${r.by}, ${r.date}`).join('\n\n')}

More reviews: ${site.yell}
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
