const asyncHandler = require('../../utils/asyncHandler');
const eventService = require('./event.service');

const listPublic = asyncHandler(async (req, res) => {
  const result = await eventService.listPublicEvents(req.validated.query);
  res.status(200).json({
    success: true,
    data: result,
  });
});

const getPublic = asyncHandler(async (req, res) => {
  const event = await eventService.getPublicEvent(req.validated.params.slugOrId);
  res.status(200).json({
    success: true,
    data: { event },
  });
});

const listMine = asyncHandler(async (req, res) => {
  const events = await eventService.listOrganizerEvents(req.user.id);
  res.status(200).json({
    success: true,
    data: { events },
  });
});

const create = asyncHandler(async (req, res) => {
  const event = await eventService.createEvent(req.user.id, req.validated.body);
  res.status(201).json({
    success: true,
    data: { event },
  });
});

const update = asyncHandler(async (req, res) => {
  const event = await eventService.updateEvent(
    req.validated.params.id,
    req.user,
    req.validated.body
  );
  res.status(200).json({
    success: true,
    data: { event },
  });
});

const updateStatus = asyncHandler(async (req, res) => {
  const event = await eventService.updateEventStatus(
    req.validated.params.id,
    req.user,
    req.validated.body.status
  );
  res.status(200).json({
    success: true,
    data: { event },
  });
});

const setFeatured = asyncHandler(async (req, res) => {
  const event = await eventService.setEventFeatured(
    req.validated.params.id,
    req.validated.body.isFeatured
  );
  res.status(200).json({
    success: true,
    data: { event },
  });
});

const addTier = asyncHandler(async (req, res) => {
  const ticketCategory = await eventService.addTicketCategory(
    req.validated.params.eventId,
    req.user,
    req.validated.body
  );
  res.status(201).json({
    success: true,
    data: { ticketCategory },
  });
});

const updateTier = asyncHandler(async (req, res) => {
  const ticketCategory = await eventService.updateTicketCategory(
    req.validated.params.eventId,
    req.validated.params.tierId,
    req.user,
    req.validated.body
  );
  res.status(200).json({
    success: true,
    data: { ticketCategory },
  });
});

const deleteTier = asyncHandler(async (req, res) => {
  await eventService.deleteTicketCategory(
    req.validated.params.eventId,
    req.validated.params.tierId,
    req.user
  );
  res.status(200).json({
    success: true,
    data: { message: 'Ticket category deleted' },
  });
});

module.exports = {
  listPublic,
  getPublic,
  listMine,
  create,
  update,
  updateStatus,
  setFeatured,
  addTier,
  updateTier,
  deleteTier,
};
