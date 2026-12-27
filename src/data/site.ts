/**
 * Every business fact on the site lives here, once.
 * Source: David's current website, which Lewis said is accurate (27 Dec 2026).
 * Anything still open is listed in CONTENT-TO-CONFIRM.md.
 */
export const site = {
  /** While false, every page carries a draft notice and asks search engines
   *  not to list it. Set to true for launch. */
  live: false,
  url: 'https://www.dwpolishers.co.uk',
  name: 'David Warburton French Polishing',
  legalName: 'David Warburton Limited',
  companyNumber: '09400116',
  summary:
    'David Warburton is a French polisher based near Macclesfield, Cheshire, with over 30 years’ experience. He restores and refinishes wooden furniture, floors, staircases, doors and windows, at customers’ homes and at his workshop in Marton.',
  phone: '01625 263060',
  mobile: '07717 848678',
  email: 'david@dwpolishers.co.uk',
  address: {
    street: 'The Workshop, Unit 4, Church Farm, Marton',
    locality: 'Macclesfield',
    region: 'Cheshire',
    postcode: 'SK11 9HF',
  },
  areas: [
    'Macclesfield', 'Alderley Edge', 'Altrincham', 'Bollington', 'Bowdon', 'Bramhall', 'Buxton',
    'Cheadle Hulme', 'Congleton', 'Disley', 'Hale', 'Knutsford', 'Leek', 'Mere', 'Mobberley',
    'Northwich', 'Poynton', 'Prestbury', 'Rainow', 'Sandbach', 'Warrington',
  ],
  facebook: 'https://www.facebook.com/davidwarburtonlimited/',
  instagram: 'https://www.instagram.com/davidwarburtonlimited/',
  yell: 'https://www.yell.com/biz/david-warburton-limited-macclesfield-8175656/',
};

export const tel = (n: string) => 'tel:+44' + n.replace(/\s/g, '').slice(1);

/** Where the contact form sends enquiries: a small script on the IONOS web
 *  space (public/enquiry.php). When null, the form opens the visitor's own
 *  email app instead, without the photo field. The GitHub preview cannot run
 *  the script, so it uses null. */
export const formEndpoint: string | null = import.meta.env.BASE_URL === '/' ? '/enquiry.php' : null;
