const bcrypt = require('bcrypt');
const { prisma, disconnectPrisma } = require('../src/config/prisma');

const SEED_CATEGORIES = [
  {
    name: 'Music',
    slug: 'music',
    description: 'Warehouse synth sets, arena tours, and intimate courtyard sessions.',
    icon: 'music',
  },
  {
    name: 'Tech & AI',
    slug: 'tech-ai',
    description: 'Engineering summits, founder forums, and hands-on product launches.',
    icon: 'cpu',
  },
  {
    name: 'Arts',
    slug: 'arts',
    description: 'Independent film screenings, gallery openings, and live theatre.',
    icon: 'film',
  },
  {
    name: 'Sports',
    slug: 'sports',
    description: 'Night runs, padel tournaments, motorsport watch parties, and finals.',
    icon: 'trophy',
  },
  {
    name: 'Workshops',
    slug: 'workshops',
    description: 'Small-cohort design, culinary, ceramic, and creative coding intensives.',
    icon: 'layers',
  },
  {
    name: 'Food & Pop-ups',
    slug: 'food-popups',
    description: 'Chef tasting tables, specialty coffee tastings, and night markets.',
    icon: 'utensils',
  },
];

const futureDate = (daysFromNow, hour = 19, minute = 0) => {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + daysFromNow);
  date.setUTCHours(hour, minute, 0, 0);
  return date;
};

async function main() {
  console.log('Seeding Converge database...');

  // 1. Upsert categories
  const categoryMap = {};
  for (const cat of SEED_CATEGORIES) {
    const saved = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, description: cat.description, icon: cat.icon },
      create: cat,
    });
    categoryMap[cat.slug] = saved;
  }

  // 2. Upsert local demo accounts
  const demoPasswordHash = await bcrypt.hash('ConvergeDemo123!', 10);

  await prisma.user.upsert({
    where: { email: 'admin@converge.test' },
    update: {},
    create: {
      name: 'Converge Admin',
      email: 'admin@converge.test',
      passwordHash: demoPasswordHash,
      role: 'ADMIN',
      isVerified: true,
    },
  });

  const organizer = await prisma.user.upsert({
    where: { email: 'organizer@converge.test' },
    update: {},
    create: {
      name: 'Solstice Collective',
      email: 'organizer@converge.test',
      passwordHash: demoPasswordHash,
      role: 'ORGANIZER',
      isVerified: true,
    },
  });

  await prisma.user.upsert({
    where: { email: 'attendee@converge.test' },
    update: {},
    create: {
      name: 'Demo Attendee',
      email: 'attendee@converge.test',
      passwordHash: demoPasswordHash,
      role: 'ATTENDEE',
      isVerified: true,
    },
  });

  // 3. Upsert curated published events
  const seedEvents = [
    {
      slug: 'solstice-modular-sound-festival',
      title: 'Solstice Modular & Electronic Night',
      categorySlug: 'music',
      summary: 'An audiovisual modular synthesizer showcase under the open courtyard.',
      description:
        'Experience six hours of live modular synthesis, spatial quadraphonic audio, and generative projection mapping at Jayamahal Palace Grounds.',
      venueName: 'Jayamahal Palace Grounds',
      address: '1, Jayamahal Main Rd, Bengaluru',
      city: 'Bengaluru',
      startsAt: futureDate(10, 14, 0),
      endsAt: futureDate(10, 19, 30),
      isFeatured: true,
      tiers: [
        { name: 'Early Bird', priceInPaise: 99900, totalQuantity: 150, soldQuantity: 150 },
        { name: 'General Access', priceInPaise: 149900, totalQuantity: 400, soldQuantity: 310 },
        { name: 'VIP Backstage', priceInPaise: 299900, totalQuantity: 80, soldQuantity: 54 },
      ],
    },
    {
      slug: 'systems-ai-builders-summit',
      title: 'Systems & Applied AI Builders Summit',
      categorySlug: 'tech-ai',
      summary: 'Deep technical talks on distributed Postgres, LLM inference, and production UX.',
      description:
        'A full-day single-track engineering conference bringing together infrastructure architects, AI systems researchers, and product builders.',
      venueName: 'HITEX Exhibition Centre',
      address: 'Izzat Nagar, Madhapur, Hyderabad',
      city: 'Hyderabad',
      startsAt: futureDate(18, 3, 30),
      endsAt: futureDate(18, 12, 30),
      isFeatured: true,
      tiers: [
        { name: 'Builder Pass', priceInPaise: 299900, totalQuantity: 350, soldQuantity: 245 },
        { name: 'Team Workshop + Pass', priceInPaise: 499900, totalQuantity: 100, soldQuantity: 72 },
      ],
    },
    {
      slug: 'nocturne-rooftop-cinema-collective',
      title: 'Nocturne 35mm Rooftop Cinema',
      categorySlug: 'arts',
      summary: 'Restored classic sci-fi screenings on 35mm with live ambient score.',
      description:
        'Limited to 120 wireless-headphone seats on the Ballard Estate rooftop with artisan snacks and post-screening director Q&A.',
      venueName: 'Ballard Estate Amphitheatre',
      address: 'Ballard Estate, Fort, Mumbai',
      city: 'Mumbai',
      startsAt: futureDate(22, 14, 30),
      endsAt: futureDate(22, 18, 0),
      isFeatured: true,
      tiers: [
        { name: 'Standard Deck Seat', priceInPaise: 89900, totalQuantity: 100, soldQuantity: 89 },
        { name: 'Front Lounger', priceInPaise: 149900, totalQuantity: 20, soldQuantity: 18 },
      ],
    },
    {
      slug: 'midnight-coastal-half-marathon',
      title: 'Coastal Night Run & Recovery Village',
      categorySlug: 'sports',
      summary: 'Timed 10K & 21K coastal run followed by cold plunges and live acoustics.',
      description:
        'Run along the illuminated Miramar coastline with chip timing, hydration checkpoints, and a seaside recovery lounge.',
      venueName: 'Miramar Promenade',
      address: 'Miramar Beach Rd, Panaji, Goa',
      city: 'Goa',
      startsAt: futureDate(28, 15, 30),
      endsAt: futureDate(28, 20, 0),
      isFeatured: false,
      tiers: [
        { name: '10K Timed Entry', priceInPaise: 119900, totalQuantity: 300, soldQuantity: 192 },
        { name: '21K Half Marathon', priceInPaise: 169900, totalQuantity: 200, soldQuantity: 120 },
      ],
    },
    {
      slug: 'spatial-webgl-creative-coding-lab',
      title: 'Spatial WebGL & Shader Lab',
      categorySlug: 'workshops',
      summary: 'Hands-on 4-hour studio covering GLSL shaders, Three.js, and GSAP choreography.',
      description:
        'Bring your laptop for an intensive creative coding workshop where you build an interactive 3D web scene from scratch.',
      venueName: 'Khoj Studios, Khirkee',
      address: 'S-17, Khirkee Extension, New Delhi',
      city: 'New Delhi',
      startsAt: futureDate(35, 8, 30),
      endsAt: futureDate(35, 13, 0),
      isFeatured: true,
      tiers: [
        { name: 'Lab Seat', priceInPaise: 175000, totalQuantity: 35, soldQuantity: 27 },
      ],
    },
    {
      slug: 'kaveri-acoustic-sessions',
      title: 'Kaveri Courtyard Acoustic Sessions',
      categorySlug: 'music',
      summary: 'Unplugged indie-folk & neo-classical sets in an intimate candlelit amphitheatre.',
      description:
        'Three acoustic ensembles perform unamplified and minimally mic’d sets designed for deep listening.',
      venueName: 'Koregaon Amphitheatre',
      address: 'Lane 7, Koregaon Park, Pune',
      city: 'Pune',
      startsAt: futureDate(42, 13, 0),
      endsAt: futureDate(42, 16, 30),
      isFeatured: false,
      tiers: [
        { name: 'Courtyard Seating', priceInPaise: 99900, totalQuantity: 180, soldQuantity: 104 },
      ],
    },
  ];

  for (const item of seedEvents) {
    const existing = await prisma.event.findUnique({ where: { slug: item.slug } });
    if (existing) continue;

    await prisma.event.create({
      data: {
        organizerId: organizer.id,
        categoryId: categoryMap[item.categorySlug].id,
        title: item.title,
        slug: item.slug,
        summary: item.summary,
        description: item.description,
        venueName: item.venueName,
        address: item.address,
        city: item.city,
        country: 'India',
        isOnline: false,
        startsAt: item.startsAt,
        endsAt: item.endsAt,
        timezone: 'Asia/Kolkata',
        status: 'PUBLISHED',
        isFeatured: item.isFeatured,
        ticketCategories: {
          create: item.tiers.map((tier) => ({
            name: tier.name,
            priceInPaise: tier.priceInPaise,
            currency: 'INR',
            totalQuantity: tier.totalQuantity,
            soldQuantity: tier.soldQuantity,
            maxPerOrder: 6,
          })),
        },
      },
    });
  }

  console.log('Seed completed cleanly.');
}

main()
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await disconnectPrisma();
  });
