/**
 * AquiraCraft homepage — single editable data file.
 *
 * Everything that may change later (prices, contact details, links, copy blocks)
 * lives here so the page never needs a redesign to update them.
 * Values marked PLACEHOLDER should be replaced with the real ones.
 */

export const site = {
  name: 'AquiraCraft',
  title: 'AquiraCraft — A celebration they can open',
  description:
    'AquiraCraft crafts personal, interactive celebration experiences — one private link someone you love opens, explores and remembers.',
  email: 'aquiracraft@gmail.com',
}

/** Build a mailto link to the AquiraCraft inbox with a readable subject (and optional body). */
export function mailto(subject: string, body = '') {
  const query = [`subject=${encodeURIComponent(subject)}`]
  if (body) query.push(`body=${encodeURIComponent(body)}`)
  return `mailto:${site.email}?${query.join('&')}`
}

/** Prefilled subjects, one per real action on the page. */
export const subjects = {
  birthday: 'I want a Birthday Experience',
  valentine: "I want a Valentine's Week experience",
  general: 'I want an AquiraCraft celebration',
  custom: 'A custom AquiraCraft celebration',
  question: 'A question about AquiraCraft',
  comingSoon: 'Tell me when the next AquiraCraft experience is ready',
  idea: 'My idea for AquiraCraft',
}

/** Opening line for the "Share your idea" mail so the idea arrives in one tap. */
export const ideaBody = 'Hi AquiraCraft, my idea is: '

export const nav = [
  { label: 'Experiences', href: '#experiences' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export type Experience = {
  id: string
  name: string
  kicker: string
  tagline: string
  description: string
  /** The real, live product. Preview buttons open this in a new tab. */
  previewUrl: string
  /** Subject used when the "Create" button opens the AquiraCraft inbox. */
  enquiry: string
  /** Real screenshot of the live product, stored in web/public/shots. */
  shot: string
  shotAlt: string
  /** Optional portrait crop of the live product for narrow screens. */
  shotMobile?: string
  /** PLACEHOLDER — set the real starting price, e.g. '₹1,499' */
  priceFrom: string
  duration: string
  inside: string[]
  theme: 'plum' | 'wine'
  motif: string
}

export const experiences: Experience[] = [
  {
    id: 'birthday',
    name: 'Birthday Experience',
    kicker: 'Live · Birthday',
    tagline: 'A birthday gift, made personal.',
    description:
      'A birthday studio and nineteen interactive worlds built around one person — their name in golden light, the moments you chose, and a finale that feels like the whole room singing.',
    previewUrl: 'https://wishora.aquicraft.workers.dev/',
    enquiry: subjects.birthday,
    shot: 'shots/birthday-studio.webp',
    shotAlt: 'The live Birthday Experience studio: cream and plum screens with golden sparkles and nineteen interactive worlds.',
    priceFrom: '₹—',
    duration: '≈ 2 min per world · 19 worlds to choose from',
    inside: [
      '19 interactive worlds — from balloon pop to heirloom music',
      'Their name written in light, photos in motion, your message',
      'One private link that opens in any browser',
    ],
    theme: 'plum',
    motif: '19',
  },
  {
    id: 'valentine',
    name: "Valentine's Week",
    kicker: "Live · Valentine's Week",
    tagline: 'Valentine Week, personally crafted.',
    description:
      'Eight small romantic universes, one for each day — Rose Day to the 14th — written by you, experienced by them, one quiet surprise at a time.',
    previewUrl: 'https://aquira-valentine-week.aquicraft.workers.dev/',
    enquiry: subjects.valentine,
    shot: 'shots/valentine-wide.webp',
    shotAlt: "The live Valentine's Week opening screen: deep wine background, editorial serif and rose-pink accents.",
    shotMobile: 'shots/valentine-mobile.webp',
    priceFrom: '₹—',
    duration: '8 days · 8 experiences · 07 Feb → 14 Feb',
    inside: [
      '8 day-by-day experiences with their own art and motion',
      'Personal notes, photos, a song, interactive moments',
      'Arrives as one private link you can share each morning',
    ],
    theme: 'wine',
    motif: '07 — 14',
  },
]

/** The short three-beat opening a recipient actually lives through. */
export const beats = [
  {
    n: '01',
    title: 'The envelope',
    body: 'A sealed note arrives, one quiet golden seal. Nothing else, no noise.',
    tag: 'Sealed',
  },
  {
    n: '02',
    title: 'Light escapes',
    body: 'One tap and the seal gives way — warm light spills out and the page begins to glow.',
    tag: 'One tap',
  },
  {
    n: '03',
    title: 'The real product opens',
    body: 'Their world unfolds, exactly as it will for them. Not a mockup — the live thing.',
    tag: 'Live',
  },
]

export const steps = [
  {
    n: '01',
    title: 'Tell us who it is for',
    body: 'Share their name, the date, a few photos, a message only you could write, and a song that means something to you both.',
  },
  {
    n: '02',
    title: 'We craft their experience',
    body: 'Every scene, word and spark is arranged by hand around your story, then sent back to you as a private preview link.',
  },
  {
    n: '03',
    title: 'They open it and light up',
    body: 'One link. It opens in their browser, unfolds as they scroll, and stays with them long after the last spark settles.',
  },
]

export const anatomy = [
  {
    n: '01',
    title: 'The reveal',
    body: 'A sealed envelope, one glowing seal. The first tap is the first gasp — quiet, then a bloom of light.',
    tag: 'A tap to open',
  },
  {
    n: '02',
    title: 'The message',
    body: 'Your words, set like a letter — in the typeface, pace and quiet space they deserve.',
    tag: 'Your words, their name',
  },
  {
    n: '03',
    title: 'Photos & music',
    body: 'The moments you chose, framed like keepsakes, scored by the song that belongs to you two.',
    tag: 'Keepsakes, in motion',
  },
  {
    n: '04',
    title: 'The interactive moment',
    body: 'A small game, a secret to find, something only they can unlock — the part they will replay twice.',
    tag: 'Something to touch',
  },
  {
    n: '05',
    title: 'The finale',
    body: 'A full bloom of light, their name in gold, and a feeling that lingers well after the screen goes quiet.',
    tag: 'A reason to smile',
  },
]

export const packages = [
  {
    id: 'birthday',
    name: 'Birthday Experience',
    blurb: 'One interactive birthday world, built around one person.',
    price: '₹—', // PLACEHOLDER — real price
    priceNote: 'starting price',
    includes: [
      'Your pick from 19 interactive worlds',
      'Their name in golden light',
      'Your message, photos and a song',
      'One private link, shareable anywhere',
      'Delivered within 48 hours', // PLACEHOLDER — real delivery window
      'One gentle revision pass',
    ],
    cta: { label: 'Create a birthday', subject: subjects.birthday },
    featured: false,
  },
  {
    id: 'valentine',
    name: "Valentine's Week",
    blurb: 'Eight daily experiences — from Rose Day to the 14th.',
    price: '₹—', // PLACEHOLDER — real price
    priceNote: 'starting price',
    includes: [
      '8 day-by-day interactive experiences',
      'A personal note for every day',
      'Photos, music and interactive moments',
      'One private link, one surprise each morning',
      'Delivered within 48 hours', // PLACEHOLDER — real delivery window
      'One gentle revision pass',
    ],
    cta: { label: 'Create their week', subject: subjects.valentine },
    featured: false,
  },
]

export const pricingNotes = [
  'Delivery — within 48 hours',
  'One revision pass included',
  'No hidden fees — the amount you see is the amount you pay',
]

export const faqs = [
  {
    q: 'How does my person receive it?',
    a: 'You get one private link. Share it however feels right — a message, an email, even a QR code tucked into a card. It opens in any browser, with nothing to install.',
  },
  {
    q: 'When should I order?',
    a: 'Ideally two to three days before the occasion. We deliver within 48 hours — and if your date is too tight, we will tell you honestly instead of rushing something that should feel personal.',
  },
  {
    q: 'Who can see our photos and messages?',
    a: 'Only you and the person you send it to. Your photos and words are never published, shown in a gallery or used anywhere else. Ever.',
  },
  {
    q: 'How do payments work?',
    a: 'You see the full amount before you pay anything. Payments are handled by a trusted payment partner, and we never see or store your card details.',
  },
  {
    q: 'Can I change something after ordering?',
    a: 'Yes. One revision pass is included — tell us what to adjust and we will refine it before the link reaches them.',
  },
]

export const ideas = {
  eyebrow: 'Share your ideas',
  title: 'A celebration we have not made yet?',
  line: 'Tell us the moment you want to turn into something they can open.',
  cta: 'Share your idea',
}

export const footer = {
  blurb: 'Interactive celebration experiences, crafted with emotion.',
  explore: [
    { label: 'Experiences', href: '#experiences' },
    { label: 'How it works', href: '#how-it-works' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
  ],
  policies: [
    // PLACEHOLDER — point these at real policy pages when written
    { label: 'Privacy', href: '#faq' },
    { label: 'Terms', href: '#faq' },
  ],
}
