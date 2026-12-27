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
    short: 'Tables, chairs, dressers and pianos, repaired, repolished or given a new colour.',
    title: 'Furniture restoration and French polishing',
    lead: 'David restores and refinishes antique and modern furniture, using traditional French polishing or modern lacquers.',
    body: [
      {
        heading: 'Damage that can be repaired',
        text: ['Each piece is brought back to show the natural wood. David repairs:'],
        list: ['Water marks', 'Heat marks', 'Scratches and stains', 'Fading from sunlight', 'Smoke damage'],
      },
      {
        heading: 'A new colour for an old piece',
        text: [
          'If a piece no longer suits the room, it can be refinished in a pigmented lacquer. David can match an existing colour or work from the Farrow & Ball and Laura Ashley colour charts, in gloss, satin or matt.',
          'The colour is applied without brushes, so the finish is even all over.',
        ],
      },
      {
        heading: 'What he works on',
        text: ['Dining tables and chairs, dressers and sideboards, bedroom furniture, occasional tables, pianos, garden furniture, and fitted kitchens and worktops.'],
      },
    ],
  },
  {
    slug: 'wooden-flooring-macclesfield',
    group: 'floors',
    name: 'Floors',
    short: 'Floorboards and parquet sanded, filled, stained if you like, and lacquered.',
    title: 'Wooden floor sanding and polishing',
    lead: 'David sands, fills and restores old floorboards and parquet. Most floors in the home can be sanded and polished to a high standard.',
    body: [
      {
        heading: 'How a floor is done',
        text: ['The floor is stripped and sanded with 98% dust-free equipment, then stained if you want a different colour. Three coats of water-based floor lacquer finish it.'],
      },
      {
        heading: 'The finish',
        text: ['You choose how much sheen you want. The lacquer is low odour and has added resistance to most household liquids and to daily wear.'],
      },
    ],
  },
  {
    slug: 'wooden-staircases-macclesfield',
    group: 'staircases',
    name: 'Staircases',
    short: 'Treads, handrails and balustrades, cleaned and revived or stripped and repolished.',
    title: 'Staircase restoration and polishing',
    lead: 'David restores every part of a wooden staircase, old or brand new, to the finish you ask for.',
    body: [
      {
        heading: 'Two ways to do it',
        text: ['If the finish is tired but sound, a clean and revive may be enough. If it is worn through or the wrong colour, the wood is stripped and repolished.'],
      },
      {
        heading: 'How a staircase is done',
        text: ['The woodwork is sanded and stripped with 98% dust-free equipment and stained if required. Three coats of low-odour, water-based lacquer follow, in the level of sheen you choose.'],
      },
    ],
  },
  {
    slug: 'wooden-doors-and-windows-macclesfield',
    group: 'doors',
    name: 'Doors and windows',
    short: 'Weathered exterior wood stripped, sanded and protected against sun and rain.',
    title: 'Exterior door and window restoration',
    lead: 'Outside wood fades, peels and turns silver over time. David strips and sands it back to its natural colour, then protects it.',
    body: [
      {
        heading: 'Protection from the weather',
        text: ['All exterior wood gets a finish that resists UV light and algae. It slows the greying caused by the sun, combats insects and fungal growth, and keeps peeling, flaking and blistering to a minimum.'],
      },
      {
        heading: 'Colour',
        text: ['The wood can keep its natural colour or be stained to a colour of your choice.'],
      },
      {
        heading: 'Keeping it that way',
        text: ['David recommends a maintenance coat on exterior wood every few years.'],
      },
    ],
  },
  {
    slug: 'commercial',
    projects: ['church-doors', 'listed-building-doors', 'parish-noticeboards'],
    name: 'Commercial work',
    short: 'Pub bars, boardroom tables, panelled rooms and entrance doors.',
    title: 'French polishing for businesses and public buildings',
    lead: 'David takes on larger pieces for pubs, offices, churches and councils, on site or at his workshop.',
    body: [
      {
        heading: 'What he works on',
        text: [],
        list: ['Pub bars', 'Boardroom tables', 'Panelled rooms', 'Entrance doors and window frames', 'Skirting, architraves and balustrades'],
      },
      {
        heading: 'Working on your site',
        text: ['David works alongside other trades and professionals. David Warburton Limited is fully insured, with public liability cover up to £1,000,000, and its health and safety policy is available on request.'],
      },
      {
        heading: 'Keeping it looking right',
        text: ['Maintenance visits can be arranged once a year, twice a year or every two months, for premises with a lot of visitors.'],
      },
    ],
  },
  {
    slug: 'maintenance',
    name: 'Maintenance visits',
    short: 'Regular visits for homes and businesses that keep hard-worn wood looking right.',
    title: 'Wood maintenance visits for homes and businesses',
    lead: 'Regular visits deal with knocks, surface scratches and water marks before they get worse, and add maintenance coats to exterior doors and window frames.',
    body: [
      {
        heading: 'Three levels',
        text: [],
        list: [
          'Premium: a visit every two months, for larger businesses with a lot of visitors',
          'Maxi: two visits a year, for smaller businesses, larger homes and good furniture',
          'Midi: one visit a year, for more modest homes',
        ],
      },
    ],
  },
];
export const servicePath = (s: { slug: string }) =>
  s.slug === 'maintenance' ? '/maintenance/' : `/services/${s.slug}/`;
