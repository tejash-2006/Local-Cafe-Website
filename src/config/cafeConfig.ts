/**
 * CENTRAL BUSINESS & MEDIA CONFIGURATION FOR LOLO CAFÉ
 * ----------------------------------------------------
 * Edit this file to update business hours, contact links, copy,
 * sample review cards, or swap photography & video files.
 *
 * HOW TO UPDATE IMAGES OR VIDEOS:
 * 1. Place new image (.webp/.jpg/.png) or video (.mp4) files inside
 *    `src/assets/lolo/photos/` or `src/assets/lolo/reels/`.
 * 2. Update the `src` (and `poster` for videos) paths in `MEDIA_ASSETS`
 *    or `GALLERY_ITEMS` below.
 */

export interface GalleryMediaItem {
  id: string;
  type: 'photo' | 'video';
  src: string;
  poster?: string;
  title: string;
  caption: string;
  category: 'Space' | 'Coffee & Bites' | 'Behind the Bar';
  aspect: 'wide' | 'square' | 'portrait';
}

export interface ExperienceItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  photoSrc: string;
  photoAlt: string;
  videoSrc: string;
  videoPoster: string;
  aspectClass: string;
}

export interface SampleReviewItem {
  id: string;
  label: string;
  authorLabel: string;
  context: string;
  quote: string;
  rating: number;
}

export const CAFE_CONFIG = {
  brand: {
    name: 'LOLO',
    fullName: 'LOLO Café',
    tagline: 'Good coffee, conversations & everyday moments in Jhunsi.',
    logoDark: '/src/assets/lolo/photos/lolo-logo-dark.png',
    logoCream: '/src/assets/lolo/photos/lolo-logo-cream.png',
    markDark: '/src/assets/lolo/photos/lolo-mark-dark.png',
    markCream: '/src/assets/lolo/photos/lolo-mark-cream.png',
  },

  location: {
    neighborhood: 'Jhunsi, Prayagraj',
    cityState: 'Prayagraj, Uttar Pradesh, India',
    fullAddress:
      'CWF7+F8Q, Avas Vikas, Sector Number 2, Yojna-3, Jhusi, Prayagraj, Uttar Pradesh 211019, India',
    shortAddress: 'Avas Vikas, Sector 2, Yojna-3, Jhusi, Prayagraj 211019',
    googleMapsUrl: 'https://maps.app.goo.gl/QrVdy49LPaDBJWmq7',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=LOLO+Cafe,+CWF7%2BF8Q,+Avas+Vikas,+Sector+Number+2,+Yojna-3,+Jhusi,+Prayagraj,+Uttar+Pradesh+211019&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },

  hours: {
    summary: 'Every day, 9:00 AM – 10:00 PM',
    short: 'Daily · 9 AM – 10 PM',
    days: 'Monday – Sunday',
    timeRange: '9:00 AM – 10:00 PM',
  },

  contact: {
    phoneDisplay: '+91 88586 26787',
    phoneHref: 'tel:+918858626787',
    whatsappNumber: '918858626787',
    whatsappHref: 'https://wa.me/918858626787',
    instagramHandle: '@lolocafe.jhunsi',
    instagramHref: 'https://www.instagram.com/lolocafe.jhunsi/',
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'Our Story', href: '#our-story' },
    { label: 'Experience', href: '#experience' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Find Us', href: '#find-us' },
  ],

  hero: {
    headlineLines: ['GOOD COFFEE.', 'GOOD PEOPLE.', 'GOOD TIMES.'],
    supportingText:
      'Your neighbourhood spot for coffee, conversations and moments worth slowing down for.',
    primaryCta: 'Explore LOLO',
    secondaryCta: 'Find Us',
    heroPhoto: '/src/assets/lolo/photos/kulhad-coffee-fries.webp',
    heroPhotoAlt: 'Warm kulhad coffees and crispy seasoned fries served at LOLO Café in Jhunsi',
    heroVideo: '/src/assets/lolo/reels/C2258.mp4',
    heroVideoPoster: '/src/assets/lolo/thumbs/C2258.jpg',
    featurePortrait: '/src/assets/lolo/photos/crema-espresso-cup.webp',
    featurePortraitAlt: 'Freshly brewed espresso coffee with golden crema in a glass cup at LOLO Café',
  },

  marqueePhrases: [
    'GOOD COFFEE',
    'JHUNSI, PRAYAGRAJ',
    'OPEN DAILY 9 AM – 10 PM',
    'MOMENTS WORTH SLOWING DOWN FOR',
    'NEIGHBOURHOOD CAFÉ',
    'CONVERSATIONS & COMFORT',
  ],

  about: {
    kicker: 'Our Story · Jhunsi, Prayagraj',
    heading: 'MORE THAN JUST A COFFEE STOP.',
    paragraphs: [
      'Some places are made for rushing through. Others are made for staying a little longer.',
      'LOLO is your neighbourhood space to catch up, take a break and enjoy the little things.',
    ],
    highlights: [
      { label: 'Neighbourhood', value: 'Avas Vikas, Jhunsi' },
      { label: 'Open Daily', value: '9:00 AM – 10:00 PM' },
      { label: 'Atmosphere', value: 'Warm, relaxed & unhurried' },
    ],
    primaryImage: '/src/assets/lolo/photos/storefront.webp',
    primaryImageAlt: 'LOLO Café & Restaurant storefront exterior in Jhunsi, Prayagraj',
    secondaryImage: '/src/assets/lolo/photos/mint-cooler-sandwich.webp',
    secondaryImageAlt: 'Chilled mint cooler and toasted grilled sandwich on a wooden café table',
  },

  experience: {
    kicker: 'The LOLO Experience',
    heading: 'THREE REASONS TO STAY A LITTLE LONGER.',
    items: [
      {
        number: '01',
        title: 'COFFEE & COMFORT',
        subtitle: 'A place to enjoy your favourite café moments.',
        description:
          'From steamed frothy cups served warm to crisp toasted sandwiches, wraps, and chilled mint coolers, every order is made for unhurried table time.',
        photoSrc: '/src/assets/lolo/photos/crema-espresso-cup.webp',
        photoAlt: 'Hot coffee with velvety crema in a glass mug at LOLO Café',
        videoSrc: '/src/assets/lolo/reels/C2257.mp4',
        videoPoster: '/src/assets/lolo/thumbs/C2257.jpg',
        aspectClass: 'aspect-[3/4]',
      },
      {
        number: '02',
        title: 'PEOPLE & CONVERSATIONS',
        subtitle: 'Good company makes ordinary days better.',
        description:
          'Whether it is catching up after college lectures, sharing a platter with friends, or lingering over an unhurried evening chat, the table is always open.',
        photoSrc: '/src/assets/lolo/photos/kulhad-coffee-fries.webp',
        photoAlt: 'Two warm coffees and seasoned fries shared across a wooden table at LOLO Café',
        videoSrc: '/src/assets/lolo/reels/C2308.mp4',
        videoPoster: '/src/assets/lolo/thumbs/C2308.jpg',
        aspectClass: 'aspect-[4/3]',
      },
      {
        number: '03',
        title: 'YOUR EVERYDAY ESCAPE',
        subtitle: 'A comfortable space to pause, relax and recharge.',
        description:
          'Step inside off the Jhunsi street into warm wood tones, soft ambient lighting, and a neighbourhood pace that lets the afternoon slow down.',
        photoSrc: '/src/assets/lolo/photos/cooler-bar-counter.webp',
        photoAlt: 'Chilled mint-lemon cooler resting on the LOLO Café bar counter',
        videoSrc: '/src/assets/lolo/reels/C2332.mp4',
        videoPoster: '/src/assets/lolo/thumbs/C2332.jpg',
        aspectClass: 'aspect-[3/4]',
      },
    ] satisfies ExperienceItem[],
  },

  gallery: {
    kicker: 'Visual Journal · Shot at LOLO',
    heading: 'INSIDE THE NEIGHBOURHOOD SPACE.',
    subcopy:
      'Authentic moments from our counter, kitchen, and tables in Jhunsi—click any frame or reel to view in full detail.',
    items: [
      {
        id: 'g-1',
        type: 'photo',
        src: '/src/assets/lolo/photos/kulhad-coffee-fries.webp',
        title: 'Kulhad Coffee & Fries Tray',
        caption: 'Two warm frothy coffees paired with crisp seasoned fries.',
        category: 'Coffee & Bites',
        aspect: 'wide',
      },
      {
        id: 'g-2',
        type: 'video',
        src: '/src/assets/lolo/reels/C2258.mp4',
        poster: '/src/assets/lolo/thumbs/C2258.jpg',
        title: 'Steaming at the Espresso Wand',
        caption: 'Behind-the-bar motion: frothing fresh milk in stainless pitchers.',
        category: 'Behind the Bar',
        aspect: 'wide',
      },
      {
        id: 'g-3',
        type: 'photo',
        src: '/src/assets/lolo/photos/storefront.webp',
        title: 'LOLO Jhunsi Storefront',
        caption: 'Evening glow at the LOLO Café & Restaurant entrance in Avas Vikas.',
        category: 'Space',
        aspect: 'portrait',
      },
      {
        id: 'g-4',
        type: 'photo',
        src: '/src/assets/lolo/photos/crema-espresso-cup.webp',
        title: 'Golden Crema Pour',
        caption: 'Warm, velvety coffee served in clear glass at the counter.',
        category: 'Coffee & Bites',
        aspect: 'portrait',
      },
      {
        id: 'g-5',
        type: 'photo',
        src: '/src/assets/lolo/photos/grilled-sandwich.webp',
        title: 'Grilled Café Sandwich',
        caption: 'Crisp toasted grill marks finished with creamy house drizzle.',
        category: 'Coffee & Bites',
        aspect: 'wide',
      },
      {
        id: 'g-6',
        type: 'video',
        src: '/src/assets/lolo/reels/C2331.mp4',
        poster: '/src/assets/lolo/thumbs/C2331.jpg',
        title: 'Sparkling Mint Cooler Pour',
        caption: 'Fresh citrus, crushed mint, and chilled fizz poured to order.',
        category: 'Behind the Bar',
        aspect: 'wide',
      },
      {
        id: 'g-7',
        type: 'photo',
        src: '/src/assets/lolo/photos/mint-cooler-sandwich.webp',
        title: 'Afternoon Cooler & Toastie',
        caption: 'Chilled mint-lemon cooler beside a warm grilled sandwich.',
        category: 'Coffee & Bites',
        aspect: 'portrait',
      },
      {
        id: 'g-8',
        type: 'photo',
        src: '/src/assets/lolo/photos/burger-wrap-platter.webp',
        title: 'Burger & Grilled Wrap Platter',
        caption: 'Toasted sesame burger and folded grill wrap for sharing.',
        category: 'Coffee & Bites',
        aspect: 'wide',
      },
      {
        id: 'g-9',
        type: 'photo',
        src: '/src/assets/lolo/photos/cooler-bar-counter.webp',
        title: 'At the Bar Counter',
        caption: 'Warm wooden shelves and chilled drinks waiting on the counter.',
        category: 'Space',
        aspect: 'portrait',
      },
      {
        id: 'g-10',
        type: 'video',
        src: '/src/assets/lolo/reels/C2257.mp4',
        poster: '/src/assets/lolo/thumbs/C2257.jpg',
        title: 'Steam Wand Purge',
        caption: 'Prep work behind the bar before the next coffee order.',
        category: 'Behind the Bar',
        aspect: 'wide',
      },
      {
        id: 'g-11',
        type: 'photo',
        src: '/src/assets/lolo/photos/toasted-burger.webp',
        title: 'Toasted Sesame Bun',
        caption: 'Fresh off the press on warm wooden tabletop grain.',
        category: 'Coffee & Bites',
        aspect: 'portrait',
      },
      {
        id: 'g-12',
        type: 'photo',
        src: '/src/assets/lolo/photos/mint-cooler-macro.webp',
        title: 'Fresh Mint & Citrus Detail',
        caption: 'Hand-muddled mint leaves and lemon wheel over ice.',
        category: 'Coffee & Bites',
        aspect: 'portrait',
      },
      {
        id: 'g-13',
        type: 'video',
        src: '/src/assets/lolo/reels/C2309.mp4',
        poster: '/src/assets/lolo/thumbs/C2309.jpg',
        title: 'Finishing the Grill Sandwich',
        caption: 'Plating warm sandwiches straight from the café press.',
        category: 'Behind the Bar',
        aspect: 'wide',
      },
      {
        id: 'g-14',
        type: 'photo',
        src: '/src/assets/lolo/photos/artisan-burger-closeup.webp',
        title: 'Crispy Patty Close-Up',
        caption: 'Golden crispy patty layered with fresh red onion and sauce.',
        category: 'Coffee & Bites',
        aspect: 'portrait',
      },
      {
        id: 'g-15',
        type: 'video',
        src: '/src/assets/lolo/reels/C2328.mp4',
        poster: '/src/assets/lolo/thumbs/C2328.jpg',
        title: 'Building the Signature Cooler',
        caption: 'Layering citrus syrups and fresh herbs at the drinks station.',
        category: 'Behind the Bar',
        aspect: 'wide',
      },
      {
        id: 'g-16',
        type: 'video',
        src: '/src/assets/lolo/reels/C2337.mp4',
        poster: '/src/assets/lolo/thumbs/C2337.jpg',
        title: 'Final Garnish',
        caption: 'Fresh lemon and mint garnish ready to hit the table.',
        category: 'Behind the Bar',
        aspect: 'wide',
      },
    ] satisfies GalleryMediaItem[],
  },

  testimonials: {
    kicker: 'Customer Love · Sample Layout',
    heading: 'WORDS FROM THE TABLE.',
    disclaimer:
      'Placeholder cards shown below—replace these sample entries in src/config/cafeConfig.ts with verified Google Reviews from your listing.',
    items: [
      {
        id: 'sample-1',
        label: 'Sample Guest Card 01',
        authorLabel: 'Placeholder Entry · Replace with Google Review',
        context: 'Verified Google Review Slot',
        quote:
          '“Sample review card ready for a real LOLO Café guest quote about evening coffee, warm snacks, and relaxed time with friends in Jhunsi.”',
        rating: 5,
      },
      {
        id: 'sample-2',
        label: 'Sample Guest Card 02',
        authorLabel: 'Placeholder Entry · Replace with Google Review',
        context: 'Verified Google Review Slot',
        quote:
          '“Sample review card reserved for an authentic customer review highlighting the welcoming atmosphere, service, and neighbourhood vibe.”',
        rating: 5,
      },
      {
        id: 'sample-3',
        label: 'Sample Guest Card 03',
        authorLabel: 'Placeholder Entry · Replace with Google Review',
        context: 'Verified Google Review Slot',
        quote:
          '“Sample review card ready for a verified Google Maps review covering favourite drinks, grilled bites, and casual study or catch-up sessions.”',
        rating: 5,
      },
    ] satisfies SampleReviewItem[],
  },

  contactSection: {
    kicker: 'Connect & Drop By',
    heading: 'GOOD TIMES ARE BETTER SHARED.',
    supportingText:
      'Planning a catch-up, checking table availability, or asking about today’s brews? Reach out directly on WhatsApp, give us a ring, or follow our daily stories.',
  },

  footer: {
    statement:
      'A neighbourhood café in Jhunsi, Prayagraj offering a welcoming space for coffee, conversations, friends and everyday moments.',
    copyrightName: 'LOLO Café',
  },
} as const;
