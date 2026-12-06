import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, COLLECTIONS } from '../src/content/site.mjs';
import { PAGES } from '../src/content/pages.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const abs = (path = '/') => SITE.url + path;

// ---------------------------------------------------------------- schema

const storeNode = {
  '@type': ['Store', 'LocalBusiness'],
  '@id': `${SITE.url}/#store`,
  name: SITE.name,
  alternatename: undefined,
  url: `${SITE.url}/`,
  logo: `${SITE.url}/icon-512.png`,
  image: abs(SITE.ogImage),
  description: SITE.description,
  telephone: SITE.phoneHref,
  email: SITE.email,
  foundingDate: String(SITE.foundingYear),
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.street,
    addressLocality: SITE.locality,
    addressRegion: SITE.region,
    postalCode: SITE.postalCode,
    addressCountry: SITE.country,
  },
  areaServed: { '@type': 'City', name: SITE.locality },
  sameAs: SITE.social,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Collections at Anhaar Arts Emporium',
    itemListElement: COLLECTIONS.map((c) => ({
      '@type': 'OfferCatalog',
      name: c.name,
      url: abs(`/${c.slug}/`),
    })),
  },
  knowsAbout: [
    'Kashmiri Pashmina',
    'Sozni embroidery',
    'Kani weaving',
    'Traditional silver jewellery',
    'Gemstones',
    'Hand-knotted carpets',
  ],
};
delete storeNode.alternatename;

const websiteNode = {
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  url: `${SITE.url}/`,
  name: SITE.name,
  description: SITE.description,
  publisher: { '@id': `${SITE.url}/#store` },
  inLanguage: 'en-IN',
};

const collectionList = {
  '@type': 'ItemList',
  '@id': `${SITE.url}/#collections`,
  name: 'Collections',
  itemListElement: COLLECTIONS.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    url: abs(`/${c.slug}/`),
  })),
};

const breadcrumbFor = (page) => {
  if (!page.slug) return null;
  return {
    '@type': 'BreadcrumbList',
    '@id': `${abs(page.canonicalPath)}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
      { '@type': 'ListItem', position: 2, name: page.crumb, item: abs(page.canonicalPath) },
    ],
  };
};

const faqFor = (page) => {
  if (!page.faq?.length) return null;
  return {
    '@type': 'FAQPage',
    '@id': `${abs(page.canonicalPath)}#faq`,
    mainEntity: page.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
};

const buildGraph = (page) => {
  const canonical = abs(page.canonicalPath);
  const nodes = [storeNode, websiteNode];

  if (page.slug === '') nodes.push(collectionList);

  nodes.push({
    '@type': page.schemaType || 'WebPage',
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: page.title,
    description: page.description,
    isPartOf: { '@id': `${SITE.url}/#website` },
    about: { '@id': `${SITE.url}/#store` },
    inLanguage: 'en-IN',
    primaryImageOfPage: { '@type': 'ImageObject', url: abs(page.heroImage || SITE.ogImage) },
  });

  const bc = breadcrumbFor(page);
  if (bc) nodes.push(bc);
  const faq = faqFor(page);
  if (faq) nodes.push(faq);

  return { '@context': 'https://schema.org', '@graph': nodes };
};

// ---------------------------------------------------------------- faq html

const renderFaq = (page) => {
  if (!page.faq?.length) return '';
  const items = page.faq
    .map(
      (f) => `      <details class="faq-item">
        <summary><span class="faq-q">${esc(f.q)}</span><span class="faq-mark" aria-hidden="true"></span></summary>
        <div class="faq-answer"><p>${esc(f.a)}</p></div>
      </details>`,
    )
    .join('\n');

  return `<section id="faq" class="section faq" aria-labelledby="faq-title">
  <div class="section-heading">
    <div>
      <p class="eyebrow">QUESTIONS, ANSWERED <span>FAQ</span></p>
      <h2 id="faq-title">Before you visit.<br><em>What to know.</em></h2>
    </div>
    <div class="heading-aside">
      <p>Practical answers about the emporium, the collections and the craft.</p>
    </div>
  </div>
  <div class="faq-list">
${items}
  </div>
</section>`;
};

// ---------------------------------------------------------------- compose

const headTpl = read('src/partials/head.html');
const footer = read('src/partials/footer.html').trim();
const afterFooter = read('src/partials/after-footer.html').trim();

const written = [];

for (const page of PAGES) {
  const canonicalPath = page.slug === '' ? '/' : `/${page.slug}/`;
  const canonical = abs(canonicalPath);
  const p = { ...page, canonicalPath };

  let body = read(`src/pages/${page.body}`);
  body = body.replace(/{{FAQ}}/, renderFaq(p));

  // Preload whichever image the page marks as its LCP candidate.
  const heroTag = body.match(/<img[^>]*fetchpriority="high"[^>]*>/)?.[0] || '';
  const heroSrc = heroTag.match(/src="([^"]+)"/)?.[1];
  const heroSrcset = heroTag.match(/srcset="([^"]+)"/)?.[1];
  const heroSizes = heroTag.match(/sizes="([^"]+)"/)?.[1];
  const preload = heroSrc
    ? `<link rel="preload" as="image" href="${heroSrc}"${heroSrcset ? ` imagesrcset="${heroSrcset}"` : ''}${heroSizes ? ` imagesizes="${heroSizes}"` : ''} fetchpriority="high">`
    : '';
  p.heroImage = heroSrc || SITE.ogImage;

  // On sub-pages, in-page anchors in the shared footer must point back to the homepage.
  const footerHtml = page.slug === '' ? footer : footer.replace(/href="#/g, 'href="/#');

  const html = headTpl
    .replace(/{{TITLE}}/g, esc(page.title))
    .replace(/{{DESCRIPTION}}/g, esc(page.description))
    .replace(/{{CANONICAL}}/g, canonical)
    .replace(/{{OG_IMAGE}}/g, abs(SITE.ogImage))
    .replace(/{{OG_IMAGE_ALT}}/g, esc(SITE.ogImageAlt))
    .replace(/{{PRELOAD}}/g, preload)
    .replace(/{{BODY_ATTR}}/g, page.nav === 'home' ? '' : ' data-page="collection"')
    .replace(/{{SCHEMA}}/g, `<script type="application/ld+json">${JSON.stringify(buildGraph(p))}</script>`)
    .replace(/{{MAIN}}/g, body.trim())
    .replace(/{{FOOTER}}/g, footerHtml)
    .replace(/{{AFTER_FOOTER}}/g, afterFooter);

  const out = page.slug === '' ? 'index.html' : join(page.slug, 'index.html');
  mkdirSync(dirname(join(root, out)), { recursive: true });
  writeFileSync(join(root, out), html + '\n');
  written.push({ out, bytes: html.length, canonical });
}

// ---------------------------------------------------------------- sitemap

const today = new Date().toISOString().slice(0, 10);
const urls = PAGES.map(
  (p) => `  <url>
    <loc>${abs(p.slug === '' ? '/' : `/${p.slug}/`)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq || 'monthly'}</changefreq>
    <priority>${p.priority || '0.8'}</priority>
  </url>`,
).join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
writeFileSync(join(root, 'public/sitemap.xml'), sitemap);

console.table(written);
console.log(`sitemap.xml written with ${PAGES.length} urls`);
