const crypto = require('crypto');

const slugify = (text) =>
  String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

const buildUniqueSlug = (baseText) => {
  const base = slugify(baseText) || 'event';
  const suffix = crypto.randomBytes(3).toString('hex');
  return `${base}-${suffix}`;
};

module.exports = {
  slugify,
  buildUniqueSlug,
};
