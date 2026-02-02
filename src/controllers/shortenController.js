const links = require('../models/links');
const { generateSlug, isValidSlug } = require('../utils/slug');

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

function create(req, res) {
  const { url, customSlug } = req.body;

  let slug = customSlug ? customSlug.trim() : null;

  if (slug) {
    if (!isValidSlug(slug)) {
      return res.status(400).json({
        success: false,
        errors: [{ field: 'customSlug', message: 'Invalid slug format' }],
      });
    }
    if (links.slugExists(slug)) {
      return res.status(409).json({
        success: false,
        errors: [{ field: 'customSlug', message: 'This slug is already taken' }],
      });
    }
  } else {
    let attempts = 0;
    const maxAttempts = 10;
    do {
      slug = generateSlug();
      attempts++;
    } while (links.slugExists(slug) && attempts < maxAttempts);

    if (attempts >= maxAttempts) {
      return res.status(500).json({
        success: false,
        errors: [{ field: 'slug', message: 'Could not generate unique slug' }],
      });
    }
  }

  try {
    links.create(url, slug);
    const shortUrl = `${BASE_URL.replace(/\/$/, '')}/${slug}`;
    return res.status(201).json({
      success: true,
      shortUrl,
      slug,
      originalUrl: url,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      errors: [{ field: 'server', message: 'Failed to create short link' }],
    });
  }
}

module.exports = { create };
