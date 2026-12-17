export const EVENT_FILTERS = ['All', 'Music', 'Tech & AI', 'Arts', 'Sports', 'Workshops'];

export const FEATURED_EVENTS = [
  {
    id: 'evt-1',
    slug: 'solstice-modular-sound-festival',
    title: 'Solstice Modular & Electronic Night',
    category: 'Music',
    dateLabel: 'SAT · 28 DEC · 19:30',
    city: 'Bengaluru',
    venue: 'Jayamahal Palace Grounds',
    priceLabel: '₹1,499',
    tierHint: 'Phase 2 · 86% claimed',
    claimedPct: 86,
    isTrending: true,
    accent: 'from-[#ff5a36]/40 via-[#7c5cff]/25 to-[#0b0b12]',
    tagColor: 'text-[#ff8a65] border-[#ff5a36]/30 bg-[#ff5a36]/10',
  },
  {
    id: 'evt-2',
    slug: 'systems-ai-builders-summit',
    title: 'Systems & Applied AI Builders Summit',
    category: 'Tech & AI',
    dateLabel: 'FRI · 10 JAN · 09:00',
    city: 'Hyderabad',
    venue: 'HITEX Exhibition Centre',
    priceLabel: '₹2,999',
    tierHint: 'Early Bird · 72% claimed',
    claimedPct: 72,
    isTrending: true,
    accent: 'from-[#7c5cff]/40 via-[#22d3ee]/20 to-[#0b0b12]',
    tagColor: 'text-[#a78bfa] border-[#7c5cff]/35 bg-[#7c5cff]/10',
  },
  {
    id: 'evt-3',
    slug: 'nocturne-rooftop-cinema-collective',
    title: 'Nocturne 35mm Rooftop Cinema',
    category: 'Arts',
    dateLabel: 'SUN · 12 JAN · 20:00',
    city: 'Mumbai',
    venue: 'Ballard Estate Amphitheatre',
    priceLabel: '₹899',
    tierHint: 'Limited Seating · 91% claimed',
    claimedPct: 91,
    isTrending: false,
    accent: 'from-[#f59e0b]/35 via-[#ff5a36]/20 to-[#0b0b12]',
    tagColor: 'text-[#fbbf24] border-[#f59e0b]/35 bg-[#f59e0b]/10',
  },
  {
    id: 'evt-4',
    slug: 'midnight-coastal-half-marathon',
    title: 'Coastal Night Run & Recovery Village',
    category: 'Sports',
    dateLabel: 'SAT · 18 JAN · 21:00',
    city: 'Goa',
    venue: 'Miramar Promenade',
    priceLabel: '₹1,199',
    tierHint: 'Wave B Open · 64% claimed',
    claimedPct: 64,
    isTrending: false,
    accent: 'from-[#10b981]/35 via-[#06b6d4]/20 to-[#0b0b12]',
    tagColor: 'text-[#34d399] border-[#10b981]/35 bg-[#10b981]/10',
  },
  {
    id: 'evt-5',
    slug: 'spatial-webgl-creative-coding-lab',
    title: 'Spatial WebGL & Shader Lab',
    category: 'Workshops',
    dateLabel: 'SAT · 25 JAN · 14:00',
    city: 'New Delhi',
    venue: 'Khoj Studios, Khirkee',
    priceLabel: '₹1,750',
    tierHint: '30 Seats · 78% claimed',
    claimedPct: 78,
    isTrending: true,
    accent: 'from-[#ec4899]/35 via-[#7c5cff]/25 to-[#0b0b12]',
    tagColor: 'text-[#f472b6] border-[#ec4899]/35 bg-[#ec4899]/10',
  },
  {
    id: 'evt-6',
    slug: 'kaveri-acoustic-sessions',
    title: 'Kaveri Courtyard Acoustic Sessions',
    category: 'Music',
    dateLabel: 'SUN · 02 FEB · 18:30',
    city: 'Pune',
    venue: 'Koregaon Amphitheatre',
    priceLabel: '₹999',
    tierHint: 'General · 58% claimed',
    claimedPct: 58,
    isTrending: false,
    accent: 'from-[#ff5a36]/30 via-[#fbbf24]/20 to-[#0b0b12]',
    tagColor: 'text-[#ff8a65] border-[#ff5a36]/30 bg-[#ff5a36]/10',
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
    slug: 'community',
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
      'Filter by city, vibe, date, or category with real-time seat availability before you even click checkout.',
  },
  {
    step: '02',
    title: 'Atomic Seat Lock & Razorpay Checkout',
    description:
      'Your selected ticket tiers are transaction-locked while you pay seamlessly via UPI, cards, or netbanking.',
  },
  {
    step: '03',
    title: 'Instant Encrypted QR Pass',
    description:
      'Receive your digital ticket on Web, Mobile, and Email within seconds—ready for sub-second gate verification.',
  },
];

export const ORGANIZER_HIGHLIGHTS = [
  {
    title: 'Multi-Tier Inventory Control',
    detail: 'Launch Early Bird, VIP, and Group passes with automated sales windows and order limits.',
  },
  {
    title: 'Zero Overselling Guarantee',
    detail: 'PostgreSQL row-level transactions lock inventory during checkout so capacity stays exact.',
  },
  {
    title: 'Instant Gate QR Verification',
    detail: 'Scan attendee passes from any organizer device with duplicate-entry protection.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'We moved our 4,500-person music & visual arts weekend onto Converge. Gate check-in dropped from 40 minutes to under 6 minutes with zero duplicate-ticket headaches.',
    author: 'Rohan Deshmukh',
    role: 'Festival Director, Solstice Collective',
    metric: '4,500+ passes scanned',
  },
  {
    quote:
      'Booking tickets actually feels modern—no cluttered checkout redirects, instant UPI confirmation, and my QR pass is right there in my account.',
    author: 'Ananya Krishnan',
    role: 'Product Designer & Frequent Attendee',
    metric: '19 events attended',
  },
  {
    quote:
      'Having tiered pricing, live revenue visibility, and attendee lists in one clean workspace saved our conference team weeks of spreadsheet chaos.',
    author: 'Vikramaditya Nair',
    role: 'Lead Organizer, Systems Builders Summit',
    metric: '₹28.4L ticket volume',
  },
];
