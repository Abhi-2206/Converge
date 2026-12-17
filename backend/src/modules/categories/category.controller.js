const asyncHandler = require('../../utils/asyncHandler');
const categoryService = require('./category.service');

const list = asyncHandler(async (req, res) => {
  const categories = await categoryService.listCategories();
  res.status(200).json({
    success: true,
    data: { categories },
  });
});

const create = asyncHandler(async (req, res) => {
  const category = await categoryService.createCategory(req.validated.body);
  res.status(201).json({
    success: true,
    data: { category },
  });
});

const update = asyncHandler(async (req, res) => {
  const category = await categoryService.updateCategory(
    req.validated.params.id,
    req.validated.body
  );
  res.status(200).json({
    success: true,
    data: { category },
  });
});

module.exports = {
  list,
  create,
  update,
};
