const express = require('express');
const validateRequest = require('../../middlewares/validateRequest');
const { authenticate, authorize } = require('../../middlewares/auth');
const categoryController = require('./category.controller');
const { createCategorySchema, updateCategorySchema } = require('./category.schema');

const router = express.Router();

router.get('/', categoryController.list);
router.post(
  '/',
  authenticate,
  authorize('ADMIN'),
  validateRequest(createCategorySchema),
  categoryController.create
);
router.patch(
  '/:id',
  authenticate,
  authorize('ADMIN'),
  validateRequest(updateCategorySchema),
  categoryController.update
);

module.exports = router;
