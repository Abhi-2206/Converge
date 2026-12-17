const { z } = require('zod');

const ticketTierInputSchema = z
  .object({
    name: z.string().trim().min(2, 'Tier name must be at least 2 characters').max(60),
    description: z.string().trim().max(240).optional(),
    priceInPaise: z.number().int().min(0, 'Price cannot be negative'),
    currency: z.string().trim().toUpperCase().length(3).default('INR'),
    totalQuantity: z.number().int().positive('Total quantity must be greater than 0'),
    maxPerOrder: z.number().int().min(1).max(20).default(10),
    salesStartAt: z.coerce.date().optional(),
    salesEndAt: z.coerce.date().optional(),
  })
  .refine(
    (data) => !data.salesStartAt || !data.salesEndAt || data.salesEndAt > data.salesStartAt,
    { message: 'salesEndAt must be after salesStartAt', path: ['salesEndAt'] }
  );

const listEventsSchema = {
  query: z.object({
    search: z.string().trim().max(100).optional(),
    category: z.string().trim().max(80).optional(),
    city: z.string().trim().max(80).optional(),
    featured: z.enum(['true', 'false']).optional(),
    isOnline: z.enum(['true', 'false']).optional(),
    from: z.coerce.date().optional(),
    to: z.coerce.date().optional(),
    sort: z.enum(['soonest', 'latest', 'featured']).default('soonest'),
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(50).default(12),
  }),
};

const eventSlugOrIdSchema = {
  params: z.object({
    slugOrId: z.string().trim().min(1),
  }),
};

const createEventSchema = {
  body: z
    .object({
      title: z.string().trim().min(3, 'Title must be at least 3 characters').max(140),
      categoryId: z.string().uuid('Valid categoryId is required'),
      summary: z.string().trim().min(10, 'Summary must be at least 10 characters').max(280),
      description: z
        .string()
        .trim()
        .min(20, 'Description must be at least 20 characters')
        .max(10000),
      bannerUrl: z.string().url('Invalid banner URL').optional(),
      isOnline: z.boolean().default(false),
      venueName: z.string().trim().max(120).optional(),
      address: z.string().trim().max(240).optional(),
      city: z.string().trim().max(80).optional(),
      country: z.string().trim().max(80).default('India'),
      streamUrl: z.string().url('Invalid stream URL').optional(),
      startsAt: z.coerce.date(),
      endsAt: z.coerce.date(),
      timezone: z.string().trim().max(60).default('Asia/Kolkata'),
      ticketCategories: z.array(ticketTierInputSchema).max(10).optional().default([]),
    })
    .refine((data) => data.endsAt > data.startsAt, {
      message: 'endsAt must be after startsAt',
      path: ['endsAt'],
    })
    .refine((data) => data.isOnline || (Boolean(data.venueName) && Boolean(data.city)), {
      message: 'venueName and city are required for in-person events',
      path: ['venueName'],
    }),
};

const updateEventSchema = {
  params: z.object({
    id: z.string().uuid('Invalid event ID'),
  }),
  body: z
    .object({
      title: z.string().trim().min(3).max(140).optional(),
      categoryId: z.string().uuid().optional(),
      summary: z.string().trim().min(10).max(280).optional(),
      description: z.string().trim().min(20).max(10000).optional(),
      bannerUrl: z.string().url().nullable().optional(),
      isOnline: z.boolean().optional(),
      venueName: z.string().trim().max(120).nullable().optional(),
      address: z.string().trim().max(240).nullable().optional(),
      city: z.string().trim().max(80).nullable().optional(),
      country: z.string().trim().max(80).nullable().optional(),
      streamUrl: z.string().url().nullable().optional(),
      startsAt: z.coerce.date().optional(),
      endsAt: z.coerce.date().optional(),
      timezone: z.string().trim().max(60).optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: 'At least one field must be provided for update',
    }),
};

const updateEventStatusSchema = {
  params: z.object({
    id: z.string().uuid('Invalid event ID'),
  }),
  body: z.object({
    status: z.enum(['DRAFT', 'PUBLISHED', 'CANCELLED', 'COMPLETED']),
  }),
};

const featureEventSchema = {
  params: z.object({
    id: z.string().uuid('Invalid event ID'),
  }),
  body: z.object({
    isFeatured: z.boolean(),
  }),
};

const createTicketCategorySchema = {
  params: z.object({
    eventId: z.string().uuid('Invalid event ID'),
  }),
  body: ticketTierInputSchema,
};

const updateTicketCategorySchema = {
  params: z.object({
    eventId: z.string().uuid('Invalid event ID'),
    tierId: z.string().uuid('Invalid ticket category ID'),
  }),
  body: z
    .object({
      name: z.string().trim().min(2).max(60).optional(),
      description: z.string().trim().max(240).nullable().optional(),
      priceInPaise: z.number().int().min(0).optional(),
      totalQuantity: z.number().int().positive().optional(),
      maxPerOrder: z.number().int().min(1).max(20).optional(),
      salesStartAt: z.coerce.date().nullable().optional(),
      salesEndAt: z.coerce.date().nullable().optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: 'At least one field must be provided for update',
    }),
};

const deleteTicketCategorySchema = {
  params: z.object({
    eventId: z.string().uuid('Invalid event ID'),
    tierId: z.string().uuid('Invalid ticket category ID'),
  }),
};

module.exports = {
  listEventsSchema,
  eventSlugOrIdSchema,
  createEventSchema,
  updateEventSchema,
  updateEventStatusSchema,
  featureEventSchema,
  createTicketCategorySchema,
  updateTicketCategorySchema,
  deleteTicketCategorySchema,
};
