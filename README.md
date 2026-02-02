# URL Shortener

A simple, self-hosted URL shortener with custom short links and click analytics.

## Problem Statement

Long URLs are difficult to share, remember, and type. They clutter messages, social media posts, and printed materials. URL shorteners solve this by:

- **Shareability** — Turning lengthy links into compact, easy-to-share formats
- **Tracking** — Providing insight into how many people click your links and when
- **Branding** — Allowing custom slugs (e.g. `yoursite.com/promo`) for marketing and trust

This project provides a minimal, deployable solution you can run on your own infrastructure.

## Tech Stack

| Layer     | Technology   |
| --------- | ------------ |
| Runtime   | Node.js      |
| Framework | Express.js   |
| Database  | SQLite       |
| Frontend  | EJS templates|
| Styling   | Vanilla CSS  |

## Features

- **Custom short links** — Create short URLs with optional custom slugs (e.g. `yoursite.com/my-link`)
- **Click analytics** — Track total clicks and view clicks over time (daily breakdown)
- **Simple web UI** — Create links and view analytics in the browser

## How to Run

### Prerequisites

- Node.js 18 or later
- npm

### Setup

1. Clone the repository and install dependencies:

   ```bash
   npm install
   ```

2. Copy the example environment file and adjust if needed:

   ```bash
   cp .env.example .env
   ```

3. Start the server:

   ```bash
   npm run dev
   ```

   For production:

   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

| Variable      | Description                    | Default              |
| ------------- | ------------------------------ | -------------------- |
| `PORT`        | Server port                    | `3000`               |
| `BASE_URL`    | Base URL for short links       | `http://localhost:3000` |
| `DATABASE_URL`| Path to SQLite database file  | `./data/urls.db`     |

## Screenshots

Add screenshots of the home page and analytics dashboard to the `screenshots/` folder:

- `screenshots/home.png` — Home page with URL input form
- `screenshots/analytics.png` — Analytics dashboard showing total clicks and daily breakdown

## API

### Create short link

```http
POST /api/shorten
Content-Type: application/json

{
  "url": "https://example.com/long-url",
  "customSlug": "my-link"  // optional
}
```

### Get analytics

```http
GET /api/analytics/:slug
```

## License

ISC
