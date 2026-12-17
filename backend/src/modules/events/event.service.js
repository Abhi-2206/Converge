const { prisma } = require('../../config/prisma');
const AppError = require('../../utils/AppError');
const { buildUniqueSlug } = require('../../utils/slug');

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const eventInclude = {
  category: {
    select: { id: true, name: true, slug: true, icon: true },
  },
  organizer: {
    select: { id: true, name: true },
  },
  ticketCategories: {
    orderBy: { priceInPaise: 'asc' },
  },
};

const formatTicketCategory = (tier) => {
  const availableQuantity = Math.max(
    0,
    tier.totalQuantity - tier.soldQuantity - tier.reservedQuantity
  );
  return {
    id: tier.id,
    eventId: tier.eventId,
    name: tier.name,
    description: tier.description,
    priceInPaise: tier.priceInPaise,
    currency: tier.currency,
    totalQuantity: tier.totalQuantity,
    soldQuantity: tier.soldQuantity,
    reservedQuantity: tier.reservedQuantity,
    availableQuantity,
    maxPerOrder: tier.maxPerOrder,
    salesStartAt: tier.salesStartAt,
    salesEndAt: tier.salesEndAt,
  };
};

const formatEvent = (event) => {
  const ticketCategories = (event.ticketCategories || []).map(formatTicketCategory);
  const startingPriceInPaise =
    ticketCategories.length > 0
      ? Math.min(...ticketCategories.map((t) => t.priceInPaise))
      : null;
  const totalRemainingTickets = ticketCategories.reduce(
    (sum, tier) => sum + tier.availableQuantity,
    0
  );

  return {
    id: event.id,
    title: event.title,
    slug: event.slug,
    summary: event.summary,
    description: event.description,
    bannerUrl: event.bannerUrl,
    venueName: event.venueName,
    address: event.address,
    city: event.city,
    country: event.country,
    isOnline: event.isOnline,
    streamUrl: event.streamUrl,
    startsAt: event.startsAt,
    endsAt: event.endsAt,
    timezone: event.timezone,
    status: event.status,
    isFeatured: event.isFeatured,
    startingPriceInPaise,
    totalRemainingTickets,
    category: event.category,
    organizer: event.organizer,
    ticketCategories,
    createdAt: event.createdAt,
    updatedAt: event.updatedAt,
  };
};

const assertEventAccess = async (eventId, user) => {
  const event = await prisma.event.findUnique({
    where: { id: eventId },
    include: eventInclude,
  });

  if (!event) {
    throw new AppError('Event not found', 404, 'EVENT_NOT_FOUND');
  }

  if (user.role !== 'ADMIN' && event.organizerId !== user.id) {
    throw new AppError('You do not have permission to manage this event', 403, 'FORBIDDEN');
  }

  return event;
};

const listPublicEvents = async ({
  search,
  category,
  city,
  featured,
  isOnline,
  from,
  to,
  sort,
  page,
  limit,
}) => {
  const where = {
    status: 'PUBLISHED',
  };

  if (search) {
    where.OR = [
      { title: { contains: search, mode: 'insensitive' } },
      { summary: { contains: search, mode: 'insensitive' } },
      { venueName: { contains: search, mode: 'insensitive' } },
      { city: { contains: search, mode: 'insensitive' } },
    ];
  }

  if (category) {
    where.category = UUID_REGEX.test(category) ? { id: category } : { slug: category };
  }

  if (city) {
    where.city = { equals: city, mode: 'insensitive' };
  }

  if (featured !== undefined) {
    where.isFeatured = featured === 'true';
  }

  if (isOnline !== undefined) {
    where.isOnline = isOnline === 'true';
  }

  if (from || to) {
    where.startsAt = {
      ...(from ? { gte: from } : {}),
      ...(to ? { lte: to } : {}),
    };
  }

  let orderBy = [{ startsAt: 'asc' }];
  if (sort === 'latest') {
    orderBy = [{ createdAt: 'desc' }];
  } else if (sort === 'featured') {
    orderBy = [{ isFeatured: 'desc' }, { startsAt: 'asc' }];
  }

  const skip = (page - 1) * limit;

  const events = await prisma.event.findMany({
    where,
    orderBy,
    skip,
    take: limit,
    include: eventInclude,
  });
  const total = await prisma.event.count({ where });

  return {
    events: events.map(formatEvent),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    },
  };
};

const getPublicEvent = async (slugOrId) => {
  const where = UUID_REGEX.test(slugOrId)
    ? { id: slugOrId, status: 'PUBLISHED' }
    : { slug: slugOrId, status: 'PUBLISHED' };

  const event = await prisma.event.findFirst({
    where,
    include: eventInclude,
  });

  if (!event) {
    throw new AppError('Event not found', 404, 'EVENT_NOT_FOUND');
  }

  return formatEvent(event);
};

const listOrganizerEvents = async (organizerId) => {
  const events = await prisma.event.findMany({
    where: { organizerId },
    orderBy: { createdAt: 'desc' },
    include: eventInclude,
  });

  return events.map(formatEvent);
};

const createEvent = async (organizerId, payload) => {
  const category = await prisma.category.findUnique({ where: { id: payload.categoryId } });
  if (!category) {
    throw new AppError('Selected category does not exist', 400, 'CATEGORY_NOT_FOUND');
  }

  const slug = buildUniqueSlug(payload.title);

  const created = await prisma.$transaction(async (tx) => {
    const event = await tx.event.create({
      data: {
        organizerId,
        categoryId: payload.categoryId,
        title: payload.title,
        slug,
        summary: payload.summary,
        description: payload.description,
        bannerUrl: payload.bannerUrl || null,
        isOnline: payload.isOnline,
        venueName: payload.venueName || null,
        address: payload.address || null,
        city: payload.city || null,
        country: payload.country || 'India',
        streamUrl: payload.streamUrl || null,
        startsAt: payload.startsAt,
        endsAt: payload.endsAt,
        timezone: payload.timezone,
        status: 'DRAFT',
        ticketCategories: payload.ticketCategories?.length
          ? {
              create: payload.ticketCategories.map((tier) => ({
                name: tier.name,
                description: tier.description || null,
                priceInPaise: tier.priceInPaise,
                currency: tier.currency || 'INR',
                totalQuantity: tier.totalQuantity,
                maxPerOrder: tier.maxPerOrder || 10,
                salesStartAt: tier.salesStartAt || null,
                salesEndAt: tier.salesEndAt || null,
              })),
            }
          : undefined,
      },
      include: eventInclude,
    });

    return event;
  });

  return formatEvent(created);
};

const updateEvent = async (eventId, user, payload) => {
  const existing = await assertEventAccess(eventId, user);

  if (payload.categoryId) {
    const category = await prisma.category.findUnique({ where: { id: payload.categoryId } });
    if (!category) {
      throw new AppError('Selected category does not exist', 400, 'CATEGORY_NOT_FOUND');
    }
  }

  const nextStartsAt = payload.startsAt || existing.startsAt;
  const nextEndsAt = payload.endsAt || existing.endsAt;
  if (nextEndsAt <= nextStartsAt) {
    throw new AppError('endsAt must be after startsAt', 400, 'INVALID_EVENT_DATES');
  }

  const nextIsOnline = payload.isOnline !== undefined ? payload.isOnline : existing.isOnline;
  const nextVenueName = payload.venueName !== undefined ? payload.venueName : existing.venueName;
  const nextCity = payload.city !== undefined ? payload.city : existing.city;

  if (!nextIsOnline && (!nextVenueName || !nextCity)) {
    throw new AppError(
      'venueName and city are required for in-person events',
      400,
      'VENUE_REQUIRED'
    );
  }

  const updated = await prisma.event.update({
    where: { id: eventId },
    data: payload,
    include: eventInclude,
  });

  return formatEvent(updated);
};

const updateEventStatus = async (eventId, user, status) => {
  const existing = await assertEventAccess(eventId, user);

  if (status === 'PUBLISHED') {
    if (!existing.ticketCategories || existing.ticketCategories.length === 0) {
      throw new AppError(
        'Add at least one ticket category before publishing an event',
        400,
        'TICKET_TIER_REQUIRED'
      );
    }
    if (existing.endsAt <= new Date()) {
      throw new AppError(
        'Cannot publish an event whose end time is in the past',
        400,
        'EVENT_ALREADY_ENDED'
      );
    }
  }

  const updated = await prisma.event.update({
    where: { id: eventId },
    data: { status },
    include: eventInclude,
  });

  return formatEvent(updated);
};

const setEventFeatured = async (eventId, isFeatured) => {
  const existing = await prisma.event.findUnique({ where: { id: eventId } });
  if (!existing) {
    throw new AppError('Event not found', 404, 'EVENT_NOT_FOUND');
  }

  const updated = await prisma.event.update({
    where: { id: eventId },
    data: { isFeatured },
    include: eventInclude,
  });

  return formatEvent(updated);
};

const addTicketCategory = async (eventId, user, payload) => {
  await assertEventAccess(eventId, user);

  const tier = await prisma.ticketCategory.create({
    data: {
      eventId,
      name: payload.name,
      description: payload.description || null,
      priceInPaise: payload.priceInPaise,
      currency: payload.currency || 'INR',
      totalQuantity: payload.totalQuantity,
      maxPerOrder: payload.maxPerOrder || 10,
      salesStartAt: payload.salesStartAt || null,
      salesEndAt: payload.salesEndAt || null,
    },
  });

  return formatTicketCategory(tier);
};

const updateTicketCategory = async (eventId, tierId, user, payload) => {
  await assertEventAccess(eventId, user);

  const existingTier = await prisma.ticketCategory.findFirst({
    where: { id: tierId, eventId },
  });
  if (!existingTier) {
    throw new AppError('Ticket category not found', 404, 'TICKET_CATEGORY_NOT_FOUND');
  }

  const committedCount = existingTier.soldQuantity + existingTier.reservedQuantity;
  if (payload.totalQuantity !== undefined && payload.totalQuantity < committedCount) {
    throw new AppError(
      `Total quantity cannot be less than already sold/reserved tickets (${committedCount})`,
      409,
      'CAPACITY_BELOW_COMMITTED'
    );
  }

  const nextStart =
    payload.salesStartAt !== undefined ? payload.salesStartAt : existingTier.salesStartAt;
  const nextEnd =
    payload.salesEndAt !== undefined ? payload.salesEndAt : existingTier.salesEndAt;
  if (nextStart && nextEnd && nextEnd <= nextStart) {
    throw new AppError('salesEndAt must be after salesStartAt', 400, 'INVALID_SALES_WINDOW');
  }

  const updated = await prisma.ticketCategory.update({
    where: { id: tierId },
    data: payload,
  });

  return formatTicketCategory(updated);
};

const deleteTicketCategory = async (eventId, tierId, user) => {
  await assertEventAccess(eventId, user);

  const existingTier = await prisma.ticketCategory.findFirst({
    where: { id: tierId, eventId },
  });
  if (!existingTier) {
    throw new AppError('Ticket category not found', 404, 'TICKET_CATEGORY_NOT_FOUND');
  }

  if (existingTier.soldQuantity > 0 || existingTier.reservedQuantity > 0) {
    throw new AppError(
      'Cannot delete a ticket category that already has sold or reserved tickets',
      409,
      'TIER_HAS_BOOKINGS'
    );
  }

  await prisma.ticketCategory.delete({ where: { id: tierId } });
};

module.exports = {
  listPublicEvents,
  getPublicEvent,
  listOrganizerEvents,
  createEvent,
  updateEvent,
  updateEventStatus,
  setEventFeatured,
  addTicketCategory,
  updateTicketCategory,
  deleteTicketCategory,
};
