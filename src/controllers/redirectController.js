const links = require('../models/links');

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

function home(req, res) {
  res.render('index', { title: 'URL Shortener', baseUrl: BASE_URL });
}

function redirect(req, res) {
  const { slug } = req.params;
  const link = links.findBySlug(slug);

  if (!link) {
    return res.status(404).render('404', { title: 'Not Found', slug });
  }

  links.recordClick(link.id, req.ip, req.get('User-Agent'));
  res.redirect(302, link.original_url);
}

function analyticsPage(req, res) {
  const { slug } = req.params;
  const link = links.findBySlug(slug);

  if (!link) {
    return res.status(404).render('404', { title: 'Not Found', slug });
  }

  res.render('analytics', {
    title: `Analytics - ${slug}`,
    slug,
    shortUrl: `${BASE_URL.replace(/\/$/, '')}/${slug}`,
    originalUrl: link.original_url,
  });
}

module.exports = { home, redirect, analyticsPage };
