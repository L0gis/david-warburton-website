/** Word for word from David's Yell page (`site.yell`), newest checked
 *  27 December 2026. Shortened reviews drop whole sentences only, and "…"
 *  marks a gap. Do not correct or reword them.
 *  The first one also appears on the home page. */
export type Review = { about: string; by: string; date: string; text: string };
export const reviews: Review[] = [
  {
    about: 'Oak hallway floor',
    by: 'MikeS-5783',
    date: '2026-10-07',
    text: 'What a difference he has made - it just looks like a totally new floor. Absolutely delighted with the work and the final result. Couldn\'t recommend him enough.',
  },
  {
    about: 'Walnut veneer dining table',
    by: 'LizzyW-19',
    date: '2026-07-24',
    text: 'David took it away and within days it was returned in perfect condition looking as new as it was 20 years ago. A superb job by David who is a lovely guy and we would highly recommend.',
  },
  {
    about: 'Two chairs stained darker',
    by: 'JudithChild-541',
    date: '2026-11-12',
    text: 'What a superb job David has done. … Thanks David, won\'t hesitate to use you again.',
  },
  {
    about: 'Returning customer',
    by: 'FionaK-194',
    date: '2026-05-25',
    text: 'We’ve been customers of David previously. Never disappointed. Excellent, well-priced, prompt and friendly service. We’ve been really pleased with everything he’s polished for us.',
  },
  {
    about: 'Beech dining chairs',
    by: 'NikiB-56',
    date: '2026-05-31',
    text: 'David repaired some beech dining chairs we have which just kept falling apart. David has repaired, cleaned and polished them and they look absolutely amazing- I am just so happy with them! The table will be next!',
  },
];
