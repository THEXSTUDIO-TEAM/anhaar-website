import { SITE } from './site.mjs';

// Every page: title <= 60 chars, description 140-160 chars.
export const PAGES = [
  {
    slug: '',
    output: 'index.html',
    nav: 'home',
    body: 'home.html',
    title: 'Anhaar Arts Emporium | Kashmiri Pashmina & Art, Chennai',
    description:
      'Kashmiri Pashmina shawls, traditional silver jewellery, gemstones, carpets and handcrafted art at Anhaar Arts Emporium, Spencer Plaza, Chennai. Since 2005.',
    changefreq: 'monthly',
    priority: '1.0',
    faq: [
      {
        q: 'Where is Anhaar Arts Emporium located?',
        a: `Anhaar Arts Emporium is at ${SITE.street}, ${SITE.locality} ${SITE.postalCode}, ${SITE.region}, India. The shop sits inside Spencer Plaza on Anna Salai, one of Chennai's best-known shopping addresses.`,
      },
      {
        q: 'What does Anhaar Arts Emporium sell?',
        a: 'The emporium carries six collections: Kashmiri Pashmina and embroidered shawls, traditional silver jewellery, precious stones and gemstones, handcrafted decorative art, embroidered textiles, and knotted carpets and rugs. Pieces are chosen for craftsmanship rather than volume.',
      },
      {
        q: 'What is Kashmiri Pashmina?',
        a: 'Pashmina is woven from the fine undercoat fleece of Changthang goats, a fibre roughly 12 to 16 microns in diameter. In Kashmir it is spun and handwoven into shawls, then finished with sozni needle embroidery or woven in the kani style using small wooden sticks.',
      },
      {
        q: 'How long has Anhaar Arts Emporium been trading?',
        a: 'Anhaar Arts Emporium has traded in Chennai since 2005, working with Kashmiri textiles, jewellery and handcrafted objects. Two decades of dealing in the same crafts gives the shop a practical eye for weave, motif and finish.',
      },
      {
        q: 'How can I enquire about a piece?',
        a: `Call or message ${SITE.phoneDisplay}, email ${SITE.email}, or send a WhatsApp message. The team will confirm availability, dimensions and details for any piece shown on this site before you visit.`,
      },
      {
        q: 'What makes handcrafted Kashmiri pieces different?',
        a: 'Each piece is made by hand, so weave density, motif placement and colour vary slightly between examples. That variation is a mark of handwork rather than a defect. Printed imitations can reproduce a pattern, but not the texture, weight or drape of a woven or embroidered original.',
      },
    ],
  },
];

export default PAGES;
