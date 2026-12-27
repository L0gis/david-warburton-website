import { site } from './site';
import { services, servicePath } from './services';

const abs = (p: string) => new URL(p, site.url).href;
export const businessId = abs('/#business');

/** The business, described the way search engines and AI assistants read it.
 *  Only facts from site.ts and services.ts. */
export const business = {
  '@type': 'HomeAndConstructionBusiness',
  '@id': businessId,
  name: site.name,
  legalName: site.legalName,
  description: site.summary,
  url: abs('/'),
  telephone: ['+44' + site.phone.replace(/\s/g, '').slice(1), '+44' + site.mobile.replace(/\s/g, '').slice(1)],
  email: site.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postcode,
    addressCountry: 'GB',
  },
  areaServed: ['Cheshire', ...site.areas].map((name) => ({ '@type': 'Place', name })),
  identifier: { '@type': 'PropertyValue', propertyID: 'Companies House company number', value: site.companyNumber },
  sameAs: [site.facebook, site.instagram, site.yell],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, description: s.lead, url: abs(servicePath(s)) },
    })),
  },
};

export const crumbs = (items: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
});
