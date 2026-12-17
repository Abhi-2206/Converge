const express = require('express');
const validateRequest = require('../../middlewares/validateRequest');
const { authenticate, authorize } = require('../../middlewares/auth');
const eventController = require('./event.controller');
const {
  listEventsSchema,
  eventSlugOrIdSchema,
  createEventSchema,
  updateEventSchema,
  updateEventStatusSchema,
  featureEventSchema,
  createTicketCategorySchema,
  updateTicketCategorySchema,
  deleteTicketCategorySchema,
} = require('./event.schema');

const router = express.Router();

// Public discovery
router.get('/', validateRequest(listEventsSchema), eventController.listPublic);

// Organizer routes (registered before /:slugOrId)
router.get(
  '/organizer/mine',
  authenticate,
  authorize('ORGANIZER', 'ADMIN'),
  eventController.listMine
);
router.post(
  '/',
  authenticate,
  authorize('ORGANIZER', 'ADMIN'),
  validateRequest(createEventSchema),
  eventController.create
);
router.patch(
  '/:id',
  authenticate,
  authorize('ORGANIZER', 'ADMIN'),
  validateRequest(updateEventSchema),
  eventController.update
);
router.patch(
  '/:id/status',
  authenticate,
  authorize('ORGANIZER', 'ADMIN'),
  validateRequest(updateEventStatusSchema),
  eventController.updateStatus
);

// Admin curation
router.patch(
  '/:id/feature',
  authenticate,
  authorize('ADMIN'),
  validateRequest(featureEventSchema),
  eventController.setFeatured
);

// Ticket categories
router.post(
  '/:eventId/ticket-categories',
  authenticate,
  authorize('ORGANIZER', 'ADMIN'),
  validateRequest(createTicketCategorySchema),
  eventController.addTier
);
router.patch(
  '/:eventId/ticket-categories/:tierId',
  authenticate,
  authorize('ORGANIZER', 'ADMIN'),
  validateRequest(updateTicketCategorySchema),
  eventController.updateTier
);
router.delete(
  '/:eventId/ticket-categories/:tierId',
  authenticate,
  authorize('ORGANIZER', 'ADMIN'),
  validateRequest(deleteTicketCategorySchema),
  eventController.deleteTier
);

// Public single event lookup (UUID or slug)
router.get('/:slugOrId', validateRequest(eventSlugOrIdSchema), eventController.getPublic);

module.exports = router;
