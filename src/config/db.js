const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const dbPath = process.env.DATABASE_URL || './data/urls.db';
const dbDir = path.dirname(dbPath);

if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const db = new Database(dbPath);

// Run migrations
const migrationPath = path.join(__dirname, '..', '..', 'migrations', '001_init.sql');
const migration = fs.readFileSync(migrationPath, 'utf8');
db.exec(migration);

module.exports = db;
