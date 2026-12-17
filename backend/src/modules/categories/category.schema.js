const { z } = require('zod');

const createCategorySchema = {
  body: z.object({
    name: z.string().trim().min(2, 'Category name must be at least 2 characters').max(60),
    slug: z
      .string()
      .trim()
      .toLowerCase()
      .regex(/^[a-z0-9-]+$/, 'Slug may only contain lowercase letters, numbers, and hyphens')
      .min(2)
      .max(70)
      .optional(),
    description: z.string().trim().max(240).optional(),
    icon: z.string().trim().max(40).optional(),
  }),
};

const updateCategorySchema = {
  params: z.object({
    id: z.string().uuid('Invalid category ID'),
  }),
  body: z
    .object({
      name: z.string().trim().min(2).max(60).optional(),
      slug: z
        .string()
        .trim()
        .toLowerCase()
        .regex(/^[a-z0-9-]+$/)
        .min(2)
        .max(70)
        .optional(),
      description: z.string().trim().max(240).nullable().optional(),
      icon: z.string().trim().max(40).nullable().optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: 'At least one field must be provided for update',
    }),
};

module.exports = {
  createCategorySchema,
  updateCategorySchema,
};
