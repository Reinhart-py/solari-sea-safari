# Solari Sea Safari

Solari Sea Safari is the booking website for a full day sea and beach experience
at JBR, Dubai. Guests take a coastal boat journey, spend the evening at a
beachside camp, and book and pay for the day online.

This is a clean rebuild of the public site as one Next.js app, built to run on
Cloudflare. The homepage tells the story with video and photography, and the
booking flow saves a reservation to a Cloudflare D1 database and confirms it after
payment.

Live: https://solari-sea-safari.pages.dev

## The experience

One price, AED 500 per person, covers the full day: beach bed and umbrella, the
sea safari boat journey, a buffet dinner, live entertainment, and soft drinks.
The site presents the day in four moments, from the water to the evening camp.

## How it works

The site is a single Next.js app that runs on Cloudflare Pages. The pages and the
API routes run on the Cloudflare edge. The booking and contact forms call the API
routes, and those routes read and write a Cloudflare D1 database (SQLite).

Payment runs through Stripe, and a booking only becomes confirmed when Stripe
sends back a verified webhook.

```
Browser  ->  Next.js on Cloudflare (pages + edge API)  ->  D1 database
          <-                                            <-
Stripe   ->  webhook  ->  booking confirmed  ->  email hook
```

## What you need

- Node.js 18.18 or newer to run the app
- A Cloudflare account to deploy
- `wrangler`, the Cloudflare CLI, which is already a dev dependency

## Run it

Open a terminal in the project folder.

Install once:

```powershell
npm install
```

Create the local database and fill it with bookable dates:

```powershell
npm run db:local
```

Start the site:

```powershell
npm run dev
```

Now open http://localhost:3000 in your browser. The homepage, the booking page at
`/checkout`, and the contact page at `/contact` all work right away. In local
development the D1 database is a local file, managed by wrangler, and the seed adds
two check-in times a day for the next three weeks.

With no Stripe keys set, the site still runs. Bookings are saved as pending, and
email confirmations are logged to the server console instead of being sent.

## Settings

Local settings and secrets go in a `.dev.vars` file. Copy the example and fill in
what you have:

```powershell
Copy-Item .dev.vars.example .dev.vars
```

| Setting | What it does |
|---|---|
| `STRIPE_SECRET_KEY` | turns on Stripe payment |
| `STRIPE_WEBHOOK_SECRET` | verifies the webhook that confirms a booking |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | the public key the browser uses |
| `EMAIL_WEBHOOK_URL` | a URL that receives confirmation emails to send |

For production, set the same values as secrets on the Pages project with
`wrangler pages secret put NAME`.

## Deploy

The database is created once, then the site is built and deployed.

Create the database (once), and apply the schema and seed to it:

```powershell
npx wrangler d1 create solari-db
npm run db:remote
```

Put the database id from the create step into `wrangler.toml`.

Build and deploy:

```powershell
npm run deploy
```

Note: the Cloudflare build step uses Vercel's build under the hood, which does not
run on Windows. On Windows, run the build and deploy from WSL (Windows Subsystem
for Linux). On macOS and Linux it runs directly.

## Folders

| Folder | What is inside |
|---|---|
| `src/app/` | the pages and the edge API routes |
| `src/components/` | the header, footer, hero and FAQ |
| `src/lib/` | site content, the D1 helper, Stripe and email helpers |
| `db/` | the database schema and the seed |
| `public/assets/` | the images, video and fonts |

## Pages and API

| Path | What it is |
|---|---|
| `/` | the homepage |
| `/checkout` | pick a date and time, enter details, reserve |
| `/contact` | contact and support form |
| `GET /api/slots` | list upcoming dates and remaining places |
| `POST /api/bookings` | create a pending booking, with a capacity check |
| `POST /api/enquiries` | save a contact message |
| `POST /api/webhooks/stripe` | the only place a booking becomes confirmed |

## Notes

A booking is created as pending and holds a place in its slot. The capacity check
and the insert run in one atomic SQL statement, so a slot cannot be overbooked
even without an interactive transaction. Payment and the final confirmed status
come through the Stripe webhook, which checks the signature before it changes
anything.
