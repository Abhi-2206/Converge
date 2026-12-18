export const EVENT_FILTERS = ['All', 'Music', 'Tech & AI', 'Arts', 'Sports', 'Workshops'];

export const FEATURED_EVENTS = [
  {
    id: 'evt-1',
    index: '01',
    slug: 'solstice-modular-sound-festival',
    title: 'Solstice Modular & Electronic Night',
    category: 'Music',
    dateLabel: '28 DEC · 19:30',
    city: 'Bengaluru',
    venue: 'Jayamahal Palace Grounds',
    priceLabel: '₹1,499',
    tierHint: 'Phase 2 · 86% claimed',
    claimedPct: 86,
    isTrending: true,
    surface: 'black',
  },
  {
    id: 'evt-2',
    index: '02',
    slug: 'systems-ai-builders-summit',
    title: 'Systems & Applied AI Builders Summit',
    category: 'Tech & AI',
    dateLabel: '10 JAN · 09:00',
    city: 'Hyderabad',
    venue: 'HITEX Exhibition Centre',
    priceLabel: '₹2,999',
    tierHint: 'Early Bird · 72% claimed',
    claimedPct: 72,
    isTrending: true,
    surface: 'blue',
  },
  {
    id: 'evt-3',
    index: '03',
    slug: 'nocturne-rooftop-cinema-collective',
    title: 'Nocturne 35mm Rooftop Cinema',
    category: 'Arts',
    dateLabel: '12 JAN · 20:00',
    city: 'Mumbai',
    venue: 'Ballard Estate Amphitheatre',
    priceLabel: '₹899',
    tierHint: 'Limited Seating · 91% claimed',
    claimedPct: 91,
    isTrending: false,
    surface: 'light',
  },
  {
    id: 'evt-4',
    index: '04',
    slug: 'midnight-coastal-half-marathon',
    title: 'Coastal Night Run & Recovery Village',
    category: 'Sports',
    dateLabel: '18 JAN · 21:00',
    city: 'Goa',
    venue: 'Miramar Promenade',
    priceLabel: '₹1,199',
    tierHint: 'Wave B Open · 64% claimed',
    claimedPct: 64,
    isTrending: false,
    surface: 'light',
  },
  {
    id: 'evt-5',
    index: '05',
    slug: 'spatial-webgl-creative-coding-lab',
    title: 'Spatial WebGL & Shader Lab',
    category: 'Workshops',
    dateLabel: '25 JAN · 14:00',
    city: 'New Delhi',
    venue: 'Khoj Studios, Khirkee',
    priceLabel: '₹1,750',
    tierHint: '30 Seats · 78% claimed',
    claimedPct: 78,
    isTrending: true,
    surface: 'black',
  },
  {
    id: 'evt-6',
    index: '06',
    slug: 'kaveri-acoustic-sessions',
    title: 'Kaveri Courtyard Acoustic Sessions',
    category: 'Music',
    dateLabel: '02 FEB · 18:30',
    city: 'Pune',
    venue: 'Koregaon Amphitheatre',
    priceLabel: '₹999',
    tierHint: 'General · 58% claimed',
    claimedPct: 58,
    isTrending: false,
    surface: 'blue',
  },
];

export const CATEGORIES = [
  {
    slug: 'music',
    name: 'Concerts & Live Music',
    count: '142 upcoming',
    description: 'Warehouse synth sets, arena tours, and intimate courtyard sessions.',
    glyph: '01',
  },
  {
    slug: 'tech-ai',
    name: 'Tech & Conferences',
    count: '89 upcoming',
    description: 'Engineering summits, founder forums, and hands-on product launches.',
    glyph: '02',
  },
  {
    slug: 'arts',
    name: 'Arts & Cinema',
    count: '64 upcoming',
    description: 'Independent film screenings, gallery openings, and live theatre.',
    glyph: '03',
  },
  {
    slug: 'sports',
    name: 'Sports & Endurance',
    count: '53 upcoming',
    description: 'Night runs, padel tournaments, motorsport watch parties, and finals.',
    glyph: '04',
  },
  {
    slug: 'workshops',
    name: 'Workshops & Labs',
    count: '77 upcoming',
    description: 'Small-cohort design, culinary, ceramic, and creative coding intensives.',
    glyph: '05',
  },
  {
    slug: 'food-popups',
    name: 'Food & Cultural Pop-ups',
    count: '48 upcoming',
    description: 'Chef tasting tables, specialty coffee tastings, and night markets.',
    glyph: '06',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Discover Curated Events',
    description:
      'Filter by city, category, and date with live seat counts before you ever enter checkout.',
  },
  {
    step: '02',
    title: 'Atomic Seat Lock & Razorpay Checkout',
    description:
      'Selected ticket tiers lock inside a PostgreSQL transaction while you pay via UPI, cards, or netbanking.',
  },
  {
    step: '03',
    title: 'Instant Encrypted QR Pass',
    description:
      'Your pass syncs simultaneously to Web, React Native, and email for sub-second gate verification.',
  },
];

export const ORGANIZER_HIGHLIGHTS = [
  {
    title: 'Multi-Tier Inventory Control',
    detail: 'Configure Early Bird, VIP, and Group passes with automated sales windows and per-order caps.',
  },
  {
    title: 'Zero Overselling Guarantee',
    detail: 'PostgreSQL row-level transactions reserve inventory during checkout so capacity stays exact.',
  },
  {
    title: 'Sub-Second Gate Verification',
    detail: 'Scan digital passes from any organizer device with instant duplicate-entry protection.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'We moved our 4,500-person music and visual arts weekend onto Converge. Gate check-in dropped from 40 minutes to under 6 minutes with zero duplicate-ticket issues.',
    author: 'Rohan Deshmukh',
    role: 'Festival Director, Solstice Collective',
    metric: '4,500+ passes scanned',
  },
  {
    quote:
      'Booking tickets feels intentional and fast—no cluttered popups, instant UPI confirmation, and my QR pass is immediately accessible across desktop and mobile.',
    author: 'Ananya Krishnan',
    role: 'Product Designer & Frequent Attendee',
    metric: '19 events attended',
  },
  {
    quote:
      'Having tiered pricing, live revenue visibility, and attendee check-in in one sharp workspace saved our conference team weeks of manual reconciliation.',
    author: 'Vikramaditya Nair',
    role: 'Lead Organizer, Systems Builders Summit',
    metric: '₹28.4L ticket volume',
  },
];
