const links = require('../models/links');

function getAnalytics(req, res) {
  const { slug } = req.params;
  const link = links.findBySlug(slug);

  if (!link) {
    return res.status(404).json({
      success: false,
      error: 'Link not found',
    });
  }

  const { total, byDay } = links.getClickStats(link.id);

  return res.json({
    success: true,
    slug,
    originalUrl: link.original_url,
    totalClicks: total,
    clicksByDay: byDay,
  });
}

module.exports = { getAnalytics };
