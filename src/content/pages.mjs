import { SITE } from './site.mjs';

const collection = ({ slug, nav, body, title, description, crumb, priority, faq }) => ({
  slug,
  output: `${slug}/index.html`,
  nav: 'collection',
  body,
  schemaType: 'CollectionPage',
  title,
  description,
  crumb,
  changefreq: 'monthly',
  priority,
  faq,
});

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

  collection({
    slug: 'pashmina-shawls',
    body: 'pashmina-shawls.html',
    crumb: 'Pashmina Shawls',
    priority: '0.9',
    title: 'Kashmiri Pashmina Shawls in Chennai | Anhaar',
    description:
      'Handwoven Kashmiri Pashmina, kani and sozni embroidered shawls at Anhaar Arts Emporium, Spencer Plaza, Chennai. What to look for and how to enquire.',
    faq: [
      {
        q: 'How can I tell real Pashmina from a blend?',
        a: 'Hold it first. Genuine Pashmina feels unusually light for the warmth it holds. Then turn it over: hand sozni embroidery leaves a tidy, legible reverse, while machine work looks uniform and flat. Small irregularities in the weave are normal in handwoven cloth.',
      },
      {
        q: 'What is the difference between kani and sozni shawls?',
        a: 'Kani shawls are woven with the pattern built in, thread by thread, using small wooden sticks instead of a pattern card. Sozni shawls are woven plain and then embroidered by hand with a fine needle. Kani is slower to make and usually more costly.',
      },
      {
        q: 'How much does a Pashmina shawl cost?',
        a: `Price depends on the fibre, the density of the weave and how much hand embroidery the piece carries, so it varies widely between shawls. Call ${SITE.phoneDisplay} or message on WhatsApp with the style you have in mind and the shop will quote for what is available.`,
      },
    ],
  }),

  collection({
    slug: 'silver-jewellery',
    body: 'silver-jewellery.html',
    crumb: 'Silver Jewellery',
    priority: '0.9',
    title: 'Traditional Silver Jewellery in Chennai | Anhaar',
    description:
      'Traditional silver necklaces, engraved bracelets and beaded pieces at Anhaar Arts Emporium, Spencer Plaza, Chennai. What to check and how to care for silver.',
    faq: [
      {
        q: 'What should I look for in hand-finished silver jewellery?',
        a: 'Turn the piece over. Hand-finished work is usually as carefully worked on the back as on the face, while cast pieces are often cleaned up only where they will be seen. Then check the clasp and joints, which fail first on jewellery worn daily.',
      },
      {
        q: 'How do I stop silver from tarnishing?',
        a: 'Store each piece dry and separately, away from woollens, rubber and humid air. A soft cloth restores shine. Avoid abrasive polish on oxidised sections, because it strips the darkened recesses that give the design its contrast.',
      },
      {
        q: 'Can I see pieces before deciding?',
        a: `Yes. The collection changes, so call ${SITE.phoneDisplay} or send a WhatsApp message describing the form, size or colour you want, and the team will confirm what is in stock and set pieces aside before you visit.`,
      },
    ],
  }),

  collection({
    slug: 'gemstones',
    body: 'gemstones.html',
    crumb: 'Gemstones',
    priority: '0.8',
    title: 'Gemstones & Precious Stones in Chennai | Anhaar',
    description:
      'Loose and set gemstones at Anhaar Arts Emporium, Spencer Plaza, Chennai. How colour, cut, clarity and carat decide a stone, and what to ask before buying.',
    faq: [
      {
        q: 'How do I know what a stone actually is?',
        a: 'Ask directly, and expect a clear answer. A seller should state what the stone is and whether it has been treated, since heat treatment is normal for many species while dyeing, filling and synthesis are different matters. For a significant purchase, request a report from a recognised laboratory.',
      },
      {
        q: 'Do you sell loose stones as well as set jewellery?',
        a: `The emporium holds both loose stones and finished pieces, and the selection changes as stock moves. Call ${SITE.phoneDisplay} or message on WhatsApp with the colour, size and shape you have in mind to confirm what is currently available.`,
      },
      {
        q: 'Why does a stone look different in the shop and at home?',
        a: 'Jewellery lighting is designed to flatter colour and hide inclusions. Daylight is far less forgiving. Always ask to see a stone near a window before deciding, and judge it in the light you will actually live with.',
      },
    ],
  }),

  collection({
    slug: 'decorative-art',
    body: 'decorative-art.html',
    crumb: 'Decorative Art',
    priority: '0.8',
    title: 'Handcrafted Decorative Art in Chennai | Anhaar',
    description:
      'Hand-painted marble vases, carved figures and ornamental objects at Anhaar Arts Emporium, Spencer Plaza, Chennai. How to judge handwork and care for stone.',
    faq: [
      {
        q: 'Are the marble pieces handmade?',
        a: 'The decorative pieces are hand-worked: carved from stone or painted and finished by hand, so small variations in surface and detail are normal. Each object is individual rather than a repeated factory line, which is why dimensions and availability are confirmed by enquiry.',
      },
      {
        q: 'How should I care for marble and inlaid stone?',
        a: 'Wipe with a soft damp cloth and dry immediately. Marble stains easily, so keep wine, oil and turmeric away from an untreated surface, and avoid acidic cleaners that dull the polish. Keep pieces out of direct sun if the colour matters.',
      },
      {
        q: 'Can I check the size before visiting?',
        a: `Yes. Send a message on WhatsApp or call ${SITE.phoneDisplay} describing the space the piece needs to fill, and the team will give measurements and photographs of what is available so you can judge scale before travelling.`,
      },
    ],
  }),

  collection({
    slug: 'embroidered-textiles',
    body: 'embroidered-textiles.html',
    crumb: 'Embroidered Textiles',
    priority: '0.8',
    title: 'Kashmiri Embroidery & Textiles in Chennai | Anhaar',
    description:
      'Sozni and crewel embroidered textiles at Anhaar Arts Emporium, Spencer Plaza, Chennai. How Kashmiri embroidery is worked, how to judge it and how to care for it.',
    faq: [
      {
        q: 'What is sozni embroidery?',
        a: 'Sozni is fine Kashmiri needlework, usually worked in a single colour close to the base cloth so the design is carried by stitch direction and tiny changes in density rather than by contrast. It is quiet work that rewards close looking.',
      },
      {
        q: 'How can I tell hand embroidery from machine work?',
        a: 'Look at the reverse. Good hand embroidery leaves a tidy back with short thread ends and a legible pattern. Machine work is uniform and often stiffened with a backing that does not soften. Holding the cloth to the light also shows whether the stitching is dense.',
      },
      {
        q: 'How should an embroidered shawl be cleaned?',
        a: 'Dry clean only, and tell the cleaner what the piece is. Store it folded in acid-free tissue rather than hanging, refold along different lines each season, and keep it out of direct light, which fades both the thread and the ground cloth.',
      },
    ],
  }),

  collection({
    slug: 'carpets-rugs',
    body: 'carpets-rugs.html',
    crumb: 'Carpets & Rugs',
    priority: '0.8',
    title: 'Kashmiri Carpets & Rugs in Chennai | Anhaar',
    description:
      'Hand-knotted Kashmiri carpets and rugs in wool and silk at Anhaar Arts Emporium, Spencer Plaza, Chennai. How to judge knotting, choose a size and care for wool.',
    faq: [
      {
        q: 'How can I tell if a carpet is hand-knotted?',
        a: 'Look at the back. Hand-knotted work shows the pattern clearly in slightly irregular knots, while a machine-made carpet shows a uniform grid or a printed backing. Folding a corner also tells you something: a densely knotted carpet resists.',
      },
      {
        q: 'What size carpet does a room need?',
        a: 'In a living area, the front legs of the seating should sit on the carpet. Under a dining table, the carpet must extend far enough that chairs stay on it when pulled out. In a bedroom, runners down each side often work better than one large rug.',
      },
      {
        q: 'How do I care for a wool carpet?',
        a: 'Vacuum without the beater bar, rotate the carpet every six months so wear is even, and treat spills from the edge inwards without rubbing. Professional cleaning every few years is enough for most homes; over-washing wool does more harm than good.',
      },
    ],
  }),

  collection({
    slug: 'kashmiri-art-shop-chennai',
    body: 'kashmiri-art-shop-chennai.html',
    crumb: 'Kashmiri Art Shop, Chennai',
    priority: '0.9',
    title: 'Kashmiri Art Shop in Chennai | Anhaar Arts Emporium',
    description:
      'Visit Anhaar Arts Emporium at Spencer Plaza, Anna Salai, Chennai 600002. Kashmiri Pashmina, silver jewellery, gemstones, carpets and handcrafted art since 2005.',
    faq: [
      {
        q: 'Where exactly is Anhaar Arts Emporium in Chennai?',
        a: `The shop is at ${SITE.street}, ${SITE.locality} ${SITE.postalCode}, ${SITE.region}. It is on the first floor of Phase II at Spencer Plaza, on Anna Salai in central Chennai, a short walk from the metro corridor.`,
      },
      {
        q: 'What can I buy at the emporium?',
        a: 'Six collections share the floor: Kashmiri Pashmina and embroidered shawls, traditional silver jewellery, gemstones, handcrafted decorative art, embroidered textiles, and hand-knotted carpets and rugs. Individual pieces change as stock moves.',
      },
      {
        q: 'How do I contact the shop before visiting?',
        a: `Call or message ${SITE.phoneDisplay}, email ${SITE.email}, or send a WhatsApp message. If you are looking for a particular colour, size or kind of piece, ask in advance and the team will confirm what is available.`,
      },
    ],
  }),
];

export default PAGES;
