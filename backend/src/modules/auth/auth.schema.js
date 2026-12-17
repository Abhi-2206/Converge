const { z } = require('zod');

const clientTypeSchema = z.enum(['WEB', 'MOBILE']).default('WEB');

const registerSchema = {
  body: z.object({
    name: z
      .string({ required_error: 'Name is required' })
      .trim()
      .min(2, 'Name must be at least 2 characters')
      .max(100, 'Name must be at most 100 characters'),
    email: z
      .string({ required_error: 'Email is required' })
      .trim()
      .toLowerCase()
      .email('Please provide a valid email address'),
    password: z
      .string({ required_error: 'Password is required' })
      .min(8, 'Password must be at least 8 characters')
      .max(128, 'Password must be at most 128 characters'),
    role: z.enum(['ATTENDEE', 'ORGANIZER']).default('ATTENDEE'),
    clientType: clientTypeSchema,
  }),
};

const loginSchema = {
  body: z.object({
    email: z
      .string({ required_error: 'Email is required' })
      .trim()
      .toLowerCase()
      .email('Please provide a valid email address'),
    password: z
      .string({ required_error: 'Password is required' })
      .min(1, 'Password is required'),
    clientType: clientTypeSchema,
  }),
};

const refreshSchema = {
  body: z
    .object({
      refreshToken: z.string().min(20).optional(),
      clientType: z.enum(['WEB', 'MOBILE']).optional(),
    })
    .optional()
    .default({}),
};

const logoutSchema = {
  body: z
    .object({
      refreshToken: z.string().min(20).optional(),
    })
    .optional()
    .default({}),
};

module.exports = {
  registerSchema,
  loginSchema,
  refreshSchema,
  logoutSchema,
};
