const ALPHABET = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const SLUG_LENGTH = 6;

function generateSlug() {
  let slug = '';
  for (let i = 0; i < SLUG_LENGTH; i++) {
    slug += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  }
  return slug;
}

function isValidSlug(slug) {
  if (!slug || typeof slug !== 'string') return false;
  if (slug.length < 2 || slug.length > 32) return false;
  return /^[a-zA-Z0-9_-]+$/.test(slug);
}

module.exports = {
  generateSlug,
  isValidSlug,
};
