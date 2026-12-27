export type Group = 'furniture' | 'floors' | 'staircases' | 'doors';

/** `slug` keeps the page addresses of the current site, so existing links and
 *  search results carry on working. */
export const services: {
  slug: string; group?: Group; /** Projects to show, by file name, instead of the group. */ projects?: string[]; name: string; short: string; title: string; lead: string;
  body: { heading: string; text: string[]; list?: string[] }[];
}[] = [
  {
    slug: 'wooden-furniture-macclesfield',
    group: 'furniture',
    name: 'Furniture',
    short: 'Repairs, repolishing and colour changes for antique and modern furniture.',
    title: 'Furniture restoration and French polishing',
    lead: 'We restore antique and modern furniture at our workshop near Macclesfield, using traditional French polishing or a modern lacquer, depending on the piece and how it will be used.',
    body: [
      {
        heading: 'Repairs',
        text: ['Most surface damage can be repaired without replacing the furniture. We regularly deal with:'],
        list: ['Water marks and rings', 'Heat marks', 'Scratches and stains', 'Fading caused by sunlight', 'Smoke damage'],
      },
      {
        heading: 'Colour changes',
        text: [
          'Furniture can be refinished in a pigmented lacquer if the original colour no longer suits the room. We can match an existing colour or work from the Farrow & Ball and Laura Ashley ranges, in a gloss, satin or matt finish.',
          'Coloured finishes are applied without a brush, which leaves an even surface with no brush marks.',
        ],
      },
      {
        heading: 'Furniture we work on',
        text: ['Our work includes dining tables and chairs, dressers, sideboards, bedroom furniture, occasional tables, pianos and garden furniture. We also refinish fitted kitchens and worktops.'],
      },
    ],
  },
  {
    slug: 'wooden-flooring-macclesfield',
    group: 'floors',
    name: 'Floors',
    short: 'Sanding, staining and lacquering for floorboards and parquet.',
    title: 'Wooden floor sanding and restoration',
    lead: 'We sand, fill and refinish original floorboards and parquet. Most wooden floors in the home can be restored, including those hidden under a dark stain or an old finish.',
    body: [
      {
        heading: 'Preparation',
        text: ['The old finish is stripped and the floor is sanded using equipment that is 98% dust free. Gaps and damage are filled, and the wood can be stained if you would like a different colour.'],
      },
      {
        heading: 'Finish',
        text: ['We apply three coats of water-based floor lacquer in the level of sheen you prefer. It has little odour and resists everyday wear and most household liquids.'],
      },
    ],
  },
  {
    slug: 'wooden-staircases-macclesfield',
    group: 'staircases',
    name: 'Staircases',
    short: 'Restoration of treads, handrails, spindles and balustrades.',
    title: 'Staircase restoration and polishing',
    lead: 'We restore existing staircases and finish new ones, including the treads, handrail and balustrade.',
    body: [
      {
        heading: 'Clean and revive, or strip and repolish',
        text: ['A staircase with a sound finish may only need to be cleaned and revived. Where the finish is badly worn, or you would like a different colour, we strip the wood and repolish it.'],
      },
      {
        heading: 'Preparation and finish',
        text: ['We sand the woodwork using equipment that is 98% dust free and stain it if required. It is then finished with three coats of low-odour, water-based lacquer, in the level of sheen you prefer.'],
      },
    ],
  },
  {
    slug: 'wooden-doors-and-windows-macclesfield',
    group: 'doors',
    name: 'Doors and windows',
    short: 'Restoration and weather protection for exterior woodwork.',
    title: 'Exterior door and window restoration',
    lead: 'Exterior woodwork fades, peels and turns grey as it is exposed to the weather. We strip and sand it back to sound wood, then apply a protective exterior finish.',
    body: [
      {
        heading: 'Weather protection',
        text: ['Exterior finishes are chosen to resist UV light, algae and fungal growth. They slow the greying caused by sunlight and reduce peeling, flaking and blistering.'],
      },
      {
        heading: 'Colour',
        text: ['Doors and windows can be kept in their natural colour or stained to a colour of your choice.'],
      },
      {
        heading: 'Aftercare',
        text: ['We recommend a maintenance coat every few years to keep the wood protected.'],
      },
    ],
  },
  {
    slug: 'commercial',
    projects: ['church-doors', 'listed-building-doors', 'parish-noticeboards'],
    name: 'Commercial work',
    short: 'French polishing for pubs, offices, churches and public buildings.',
    title: 'Commercial French polishing',
    lead: 'We carry out French polishing and wood restoration for businesses, churches and councils, on site or at our workshop near Macclesfield.',
    body: [
      {
        heading: 'Typical work',
        text: [],
        list: ['Public house bars', 'Boardroom tables', 'Panelled rooms', 'Doors and window frames', 'Skirting, architraves and balustrades'],
      },
      {
        heading: 'Working on site',
        text: ['We are used to working alongside other trades. The company is fully insured, with public liability cover up to £1,000,000, and our health and safety policy is available on request.'],
      },
      {
        heading: 'Ongoing maintenance',
        text: ['Regular maintenance visits can be arranged for bars, tables, doors and other woodwork that sees heavy use.'],
      },
    ],
  },
  {
    slug: 'maintenance',
    name: 'Maintenance visits',
    short: 'Scheduled care for woodwork in homes and business premises.',
    title: 'Maintenance for furniture and woodwork',
    lead: 'Our maintenance service keeps polished surfaces and exterior woodwork in good condition. We repair knocks, surface scratches and water marks, and apply maintenance coats to exterior doors and window frames.',
    body: [
      {
        heading: 'Service levels',
        text: [],
        list: [
          'Premium: a visit every two months, intended for larger businesses with many visitors',
          'Maxi: two visits a year, for smaller businesses, larger homes and quality furniture',
          'Midi: one visit a year, for smaller homes',
        ],
      },
    ],
  },
];
export const servicePath = (s: { slug: string }) =>
  s.slug === 'maintenance' ? '/maintenance/' : `/services/${s.slug}/`;
