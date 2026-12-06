// Single source of truth for business facts used across pages and structured data.
// Only facts stated on the live site (or confirmed by the owner) belong here.

export const SITE = {
  name: 'Anhaar Arts Emporium',
  legalName: 'Anhaar Arts Emporium',
  url: 'https://www.anhaarartsemporium.store',
  tagline: 'The Art of Timeless Craftsmanship',
  description:
    'Anhaar Arts Emporium, Spencer Plaza, Chennai — Kashmiri Pashmina shawls, traditional silver jewellery, gemstones, carpets and handcrafted art. Established 2005.',

  phoneDisplay: '+91 99626 68397',
  phoneHref: '+919962668397',
  email: 'meervicky@gmail.com',
  whatsapp: '919962668397',

  street: 'No. F-107, First Floor, Phase II, Spencer Plaza, 769 Anna Salai',
  locality: 'Chennai',
  region: 'Tamil Nadu',
  postalCode: '600002',
  country: 'IN',

  foundingYear: 2005,
  ogImage: '/og-image.jpg',
  ogImageAlt:
    'The Anhaar Arts Emporium storefront in Spencer Plaza, Chennai, with embroidered shawls and handcrafted displays',

  social: [
    'https://www.instagram.com/meervicky',
    'https://www.facebook.com/share/14wHP7BU3fR/',
  ],
};

export const COLLECTIONS = [
  {
    slug: 'pashmina-shawls',
    name: 'Kashmiri Pashmina & Embroidered Shawls',
    short: 'Pashmina Shawls',
    image: 'pashmina-portrait.jpg',
    summary:
      'Handwoven Kashmiri Pashmina and embroidered shawls, chosen for drape, motif and the fineness of the weave.',
  },
  {
    slug: 'silver-jewellery',
    name: 'Traditional Silver Jewellery',
    short: 'Silver Jewellery',
    image: 'silver-jewellery.jpg',
    summary:
      'Traditional silver necklaces, engraved bracelets and beaded pieces with intricate hand-worked detail.',
  },
  {
    slug: 'gemstones',
    name: 'Precious Stones & Gemstones',
    short: 'Gemstones',
    image: 'gemstones.jpg',
    summary:
      'Loose and set stones across a wide spectrum of colour, cut and character.',
  },
  {
    slug: 'decorative-art',
    name: 'Handcrafted Decorative Art',
    short: 'Decorative Art',
    image: 'painted-vases.jpg',
    summary:
      'Marble vases, carved figures and ornamental objects made by hand.',
  },
  {
    slug: 'embroidered-textiles',
    name: 'Embroidered Textiles',
    short: 'Embroidered Textiles',
    image: 'floral-embroidery.jpg',
    summary:
      'Floral and paisley embroidery worked in fine thread on soft woven grounds.',
  },
  {
    slug: 'carpets-rugs',
    name: 'Carpets & Rugs',
    short: 'Carpets & Rugs',
    image: 'heritage-carpet.jpg',
    summary:
      'Knotted carpets and textiles that bring pattern and warmth into a room.',
  },
];

export const faqPhone = {
  q: 'How can I enquire about a piece?',
  a: `Call or message the emporium on ${SITE.phoneDisplay}, email ${SITE.email}, or send a WhatsApp message. The team will confirm availability, dimensions and details for any piece you have seen on this site.`,
};

export const faqLocation = {
  q: 'Where is Anhaar Arts Emporium located?',
  a: `Anhaar Arts Emporium is at ${SITE.street}, ${SITE.locality} ${SITE.postalCode}, ${SITE.region}, India. The shop is on the first floor of Phase II in Spencer Plaza, on Anna Salai.`,
};
