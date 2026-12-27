import { site } from './site';

/** Each answer makes sense on its own, so it can be quoted without the rest
 *  of the page. Every one is based on David's own site, projects or reviews,
 *  except the first, which is general trade knowledge. */
export const questions: { heading: string; items: { q: string; a: string }[] }[] = [
  {
    heading: 'Furniture',
    items: [
      { q: 'What is French polishing?', a: 'French polishing is a traditional method of finishing wood. Thin coats of shellac are applied by hand with a cloth pad and built up gradually, which brings out the grain and gives a deep shine. We also use modern lacquers, which can be more practical for furniture in daily use.' },
      { q: 'Can water marks and heat marks be removed from a table?', a: 'Yes, in most cases. We repair water marks, heat marks, scratches and stains on wooden tables. If the damage has gone through the finish, we strip and sand the top and then repolish it.' },
      { q: 'Can sun-faded furniture be restored?', a: 'Yes. We remove the old polish and sand the faded surface to bring back the colour of the wood before repolishing. We restored an antique mahogany dressing table this way after sunlight had bleached it.' },
      { q: 'Can smoke-damaged furniture be restored?', a: 'Often, yes. After one house fire we stripped, sanded and refinished an oak dining table, a sideboard and a small seat, all of which had been badly damaged by smoke.' },
      { q: 'Can you change the colour of my furniture?', a: 'Yes. We can match an existing colour or work from the Farrow & Ball and Laura Ashley ranges, in gloss, satin or matt. We can also stain wood darker while keeping the grain visible, or strip a dark finish back to natural wood.' },
      { q: 'Can paint be removed from wooden furniture?', a: 'Yes. We have stripped gloss black paint from a pair of carved oak chairs and finished them with clear polish and wax.' },
      { q: 'Does furniture always need to be stripped?', a: 'No. Where the original finish can be kept, we repair the damaged areas and then clean and revive the piece. We restored a black piano this way so that the stencilling on its lid was not lost.' },
      { q: 'Do you collect and deliver furniture?', a: 'We can usually collect furniture and return it when the work is finished. Please ask when you get in touch, as it depends on the piece and where you are.' },
    ],
  },
  {
    heading: 'Floors, staircases and exterior wood',
    items: [
      { q: 'Does sanding a floor make a lot of dust?', a: 'We use sanding equipment that is 98% dust free. The water-based lacquer we apply afterwards has little odour.' },
      { q: 'How long does it take to restore a wooden floor?', a: 'It depends on the size and condition of the floor. As a guide, we stripped, sanded and refinished a parquet floor covering a hallway, dining room and living room in five days.' },
      { q: 'How often should exterior wood be treated?', a: 'We recommend a maintenance coat every few years for exterior doors and windows. It keeps the wood protected against sunlight, rain and algae.' },
    ],
  },
  {
    heading: 'Working with us',
    items: [
      { q: 'Which areas do you cover?', a: `${site.name} is based in Marton, near Macclesfield, and works throughout Cheshire and the surrounding area. This includes ${site.areas.slice(1, -1).join(', ')} and ${site.areas.at(-1)}. We travel further for some projects.` },
      { q: 'Do you work on site or at a workshop?', a: 'Both. Floors, staircases and fitted woodwork are restored on site. Furniture can be taken to our workshop at Church Farm in Marton.' },
      { q: 'How much does French polishing cost?', a: `The cost depends on the size of the piece, its condition and the finish you choose, so we discuss each job before giving a price. Photographs help us to advise you. Call ${site.mobile} or email ${site.email}.` },
      { q: 'Do you take on commercial work?', a: 'Yes. We work on public house bars, boardroom tables, panelled rooms and other commercial woodwork. Past projects include church doors, parish council noticeboards and the entrance doors of a listed building in Manchester.' },
      { q: 'Are you insured?', a: 'Yes. David Warburton Limited is fully insured, with public liability cover up to £1,000,000. Our health and safety policy is available on request.' },
    ],
  },
];
