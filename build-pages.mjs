import { lstatSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { AHMEDABAD_FLIGHT_SURCHARGE, KG_DATA, STARTING_PRICE, formatINR, renderComparisonRows, renderPackageCards, renderPackageOptions } from './packages.mjs';

const root = fileURLToPath(new URL('.', import.meta.url));
const output = join(root, 'dist');
const publicFiles = [
  'index.html',
  '404.html',
  'styles.css',
  'script.js',
  'packages.mjs',
  'consent.js',
  'robots.txt',
  'llms.txt',
  'favicon.ico',
  'assets/favicon-32.png',
  'assets/apple-touch-icon.png',
  'assets/kg-logo.png',
  'assets/hero-haram.jpg',
  'assets/madina-nabawi.jpg',
  'assets/mina-tents.jpg',
  'assets/makkah-hotel.jpg',
];

const siteUrl = process.env.SITE_URL?.trim();
const gtmId = 'GTM-TZDG5RC8';
const gaId = process.env.GA4_MEASUREMENT_ID?.trim() || '';
let origin = '';
if (siteUrl) {
  const url = new URL(siteUrl);
  if (url.protocol !== 'https:' || url.href !== url.origin + '/' || url.username || url.password) {
    throw new Error('SITE_URL must be a public HTTPS origin without a path, query or fragment.');
  }
  origin = url.origin;
}
if (gaId && !/^G-[A-Z0-9]+$/.test(gaId)) throw new Error('Invalid GA4_MEASUREMENT_ID.');

const files = new Map(publicFiles.map((name) => {
  const path = join(root, name);
  if (!lstatSync(path).isFile()) throw new Error('Expected a regular public file: ' + name);
  return [name, readFileSync(path)];
}));
function structuredData(origin) {
  const home = origin + '/';
  const organization = { '@id': home + '#organization' };
  const website = { '@id': home + '#website' };
  const packageList = { '@id': home + '#packages' };
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...organization,
        '@type': 'Organization',
        additionalType: 'https://schema.org/TravelAgency',
        name: 'KG Tours & Travels',
        url: home,
        logo: home + 'assets/kg-logo.png',
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'travel booking',
          telephone: '+91-99097-39266',
          url: home + '#contact',
        },
      },
      {
        ...website,
        '@type': 'WebSite',
        name: 'KG Tours & Travels',
        url: home,
        publisher: organization,
        inLanguage: 'en-IN',
      },
      {
        '@type': 'WebPage',
        '@id': home + '#webpage',
        url: home,
        name: 'Hajj 2027 Packages from India & Umrah Tours',
        isPartOf: website,
        about: organization,
        mainEntity: packageList,
        inLanguage: 'en-IN',
      },
      {
        ...packageList,
        '@type': 'ItemList',
        name: 'Hajj 2027 packages',
        itemListElement: KG_DATA.map((pkg, index) => {
          const url = home + '#package-' + pkg.id;
          return {
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'TouristTrip',
              '@id': url,
              url,
              name: pkg.name + ' (' + pkg.code + ') — Hajj 2027',
              description: pkg.nights + ' · ' + pkg.tourType + ' Hajj package. The starting price is per person before GST and TCS.',
              image: new URL(pkg.img, home).href,
              provider: organization,
              offers: {
                '@type': 'Offer',
                url,
                priceSpecification: {
                  '@type': 'UnitPriceSpecification',
                  price: pkg.rooms[0].price,
                  priceCurrency: 'INR',
                  unitText: 'person',
                },
              },
            },
          };
        }),
      },
    ],
  };
  return '<script type="application/ld+json">' +
    JSON.stringify(data).replaceAll('<', '\\u003c') + '</script>';
}

const index = files.get('index.html').toString('utf8');
const priceAnswer = 'The brochure lists ' + KG_DATA.length + ' Hajj packages of 12 to 38 nights, starting at ' + formatINR(STARTING_PRICE) + '.';
const metadata = origin ? [
  '<link rel="canonical" href="' + origin + '/">',
  '<meta property="og:url" content="' + origin + '/">',
  '<meta property="og:image" content="' + origin + '/assets/hero-haram.jpg">',
  '<meta property="og:image:width" content="1376">',
  '<meta property="og:image:height" content="768">',
  '<meta property="og:image:alt" content="The Kaaba and Masjid al-Haram courtyard at golden hour">',
  '<meta name="twitter:image" content="' + origin + '/assets/hero-haram.jpg">',
  structuredData(origin),
] : ['<meta name="robots" content="noindex, nofollow">'];
files.set('index.html', index
  .replace('<!-- production-metadata -->', () => metadata.join('\n  '))
  .replace('<!-- package-cards -->', () => renderPackageCards(KG_DATA))
  .replace(/<!-- ahmedabad-surcharge -->.*?<!-- \/ahmedabad-surcharge -->/, () => formatINR(AHMEDABAD_FLIGHT_SURCHARGE))
  .replace(/<!-- starting-price -->.*?<!-- \/starting-price -->/, () => formatINR(STARTING_PRICE))
  .replace(/<!-- package-price-answer -->.*?<!-- \/package-price-answer -->/, () => priceAnswer)
  .replace('<!-- package-comparison -->', () => renderComparisonRows())
  .replace('<!-- estimator-package-options -->', () => renderPackageOptions())
  .replace('<!-- callback-package-options -->', () => renderPackageOptions())
  .replace('data-gtm-id=""', 'data-gtm-id="' + (origin ? gtmId : '') + '"')
  .replace('data-ga-id=""', 'data-ga-id="' + (origin ? gaId : '') + '"'));

if (origin) {
  files.set('robots.txt', files.get('robots.txt').toString('utf8').replace(/^Sitemap: .*$/m, () => 'Sitemap: ' + origin + '/sitemap.xml'));
  files.set('llms.txt', files.get('llms.txt').toString('utf8').replaceAll('](/', '](' + origin + '/'));
  const sitemap = readFileSync(join(root, 'sitemap.xml'), 'utf8');
  const sitemapOrigin = origin.replaceAll('&', '&amp;');
  files.set('sitemap.xml', sitemap.replace(/<loc>https:\/\/[^/<]+/g, () => '<loc>' + sitemapOrigin));
} else {
  files.set('robots.txt', 'User-agent: *\nDisallow: /\n');
}

// Refuse to publish an output folder containing unapproved files or links.
const allowedOutput = new Set([...publicFiles, 'sitemap.xml']);
const outputInfo = lstatSync(output, { throwIfNoEntry: false });
if (outputInfo && !outputInfo.isDirectory()) throw new Error('dist must be a regular directory.');
if (outputInfo) {
  for (const name of readdirSync(output)) {
    const entry = lstatSync(join(output, name));
    if (name === 'assets' && entry.isDirectory()) {
      for (const asset of readdirSync(join(output, name))) {
        if (!allowedOutput.has('assets/' + asset) || !lstatSync(join(output, name, asset)).isFile()) {
          throw new Error('Unexpected entry in dist/assets: ' + asset);
        }
      }
    } else if (!allowedOutput.has(name) || !entry.isFile()) {
      throw new Error('Unexpected entry in dist: ' + name);
    }
  }
}
mkdirSync(join(output, 'assets'), { recursive: true });
const sitemapPath = join(output, 'sitemap.xml');
if (!origin && lstatSync(sitemapPath, { throwIfNoEntry: false })) unlinkSync(sitemapPath);
for (const [name, content] of files) writeFileSync(join(output, name), content);
console.log('Cloudflare Pages output: dist (' + files.size + ' files).');
if (!origin) console.log('Set SITE_URL for an indexable production build.');
