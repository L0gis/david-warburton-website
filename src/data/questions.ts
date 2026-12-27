import { site } from './site';
/** Plain answers that stand on their own, so an AI assistant can quote one
 *  without the rest of the page. */
export const questions: { q: string; a: string }[] = [
  { q: 'What is French polishing?', a: 'French polishing is a traditional way of finishing wood. Many thin coats of shellac are built up by hand with a cloth pad, which gives a deep shine and brings out the grain. David Warburton uses it alongside modern lacquers, and advises which suits each piece.' },
  { q: 'Which areas does David Warburton cover?', a: `David is based in Marton, near Macclesfield, and works across Cheshire and nearby towns, including ${site.areas.slice(1, -1).join(', ')} and ${site.areas.at(-1)}. He travels further when a job needs it.` },
  { q: 'Do you work at my home or in a workshop?', a: 'Both. Floors, staircases and fixed woodwork are done on site. Furniture can be restored at the workshop at Church Farm, Marton.' },
  { q: 'Can water marks, heat marks and scratches be removed from a table?', a: 'Yes, in most cases. David repairs water marks, heat marks, scratches, stains and sun fading on wooden furniture. Where needed, he strips and sands the top and then repolishes it.' },
  { q: 'Can you change the colour of my furniture?', a: 'Yes. David can match an existing colour or work from the Farrow & Ball and Laura Ashley colour charts, in gloss, satin or matt. He can also stain wood darker and keep the grain visible, or strip a dark finish back to the natural wood.' },
  { q: 'Is floor sanding very dusty?', a: 'David uses 98% dust-free sanding equipment for floors and staircases. The water-based lacquer that follows is low odour.' },
  { q: 'How long does a floor take?', a: 'It depends on the size and condition. As an example, stripping, sanding and refinishing a parquet floor through a hallway, dining room and living room took David five days.' },
  { q: 'Does everything have to be stripped back?', a: 'No. Sometimes a repair with a clean and revive is better. On one black piano, David matched and repaired each damaged area so that the original stencilling on the lid was kept.' },
  { q: 'Do you take on commercial work?', a: 'Yes. David works on larger items such as pub bars, boardroom tables and panelled rooms, alongside other trades where needed. Past jobs include church doors, parish council noticeboards and the doors of a listed building in Manchester.' },
  { q: 'Are you insured?', a: 'Yes. David Warburton Limited is fully insured, with public liability cover up to £1,000,000. Its health and safety policy is available on request.' },
  { q: 'How much does it cost?', a: `Every job is different, so David talks it through with you before giving a price. Call ${site.phone} or ${site.mobile}, or email ${site.email}.` },
];
