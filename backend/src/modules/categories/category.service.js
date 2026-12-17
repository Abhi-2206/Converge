const { prisma } = require('../../config/prisma');
const AppError = require('../../utils/AppError');
const { slugify } = require('../../utils/slug');

const listCategories = async () => {
  const categories = await prisma.category.findMany({
    orderBy: { name: 'asc' },
    include: {
      _count: {
        select: {
          events: {
            where: { status: 'PUBLISHED' },
          },
        },
      },
    },
  });

  return categories.map((cat) => ({
    id: cat.id,
    name: cat.name,
    slug: cat.slug,
    description: cat.description,
    icon: cat.icon,
    publishedEventCount: cat._count.events,
  }));
};

const createCategory = async ({ name, slug, description, icon }) => {
  const resolvedSlug = slug || slugify(name);
  if (!resolvedSlug) {
    throw new AppError('Could not derive a valid slug from category name', 400, 'INVALID_SLUG');
  }

  return prisma.category.create({
    data: {
      name,
      slug: resolvedSlug,
      description: description || null,
      icon: icon || null,
    },
  });
};

const updateCategory = async (id, data) => {
  const existing = await prisma.category.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError('Category not found', 404, 'CATEGORY_NOT_FOUND');
  }

  return prisma.category.update({
    where: { id },
    data,
  });
};

module.exports = {
  listCategories,
  createCategory,
  updateCategory,
};
