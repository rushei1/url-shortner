const db = require('../config/db');

function create(originalUrl, slug) {
  const stmt = db.prepare(
    'INSERT INTO links (slug, original_url) VALUES (?, ?)'
  );
  const result = stmt.run(slug, originalUrl);
  return result.lastInsertRowid;
}

function findBySlug(slug) {
  const stmt = db.prepare('SELECT * FROM links WHERE slug = ?');
  return stmt.get(slug);
}

function slugExists(slug) {
  const link = findBySlug(slug);
  return !!link;
}

function recordClick(linkId, ip = null, userAgent = null) {
  const stmt = db.prepare(
    'INSERT INTO clicks (link_id, ip, user_agent) VALUES (?, ?, ?)'
  );
  stmt.run(linkId, ip, userAgent);
}

function getClickStats(linkId) {
  const totalStmt = db.prepare(
    'SELECT COUNT(*) as count FROM clicks WHERE link_id = ?'
  );
  const total = totalStmt.get(linkId).count;

  const dailyStmt = db.prepare(`
    SELECT date(clicked_at) as date, COUNT(*) as count
    FROM clicks
    WHERE link_id = ?
    GROUP BY date(clicked_at)
    ORDER BY date DESC
    LIMIT 30
  `);
  const byDay = dailyStmt.all(linkId);

  return { total, byDay };
}

module.exports = {
  create,
  findBySlug,
  slugExists,
  recordClick,
  getClickStats,
};
