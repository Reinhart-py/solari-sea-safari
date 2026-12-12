# Solari Sea Safari

Solari Sea Safari is the booking website for a full day sea and beach experience
at JBR, Dubai. Guests take a coastal boat journey, spend the evening at a
beachside camp, and book and pay for the day online.

This is a clean rebuild of the public site as one Next.js app. The homepage tells
the story with video and photography, and the booking flow saves a reservation to
a database and confirms it after payment.

## The experience

One price, AED 500 per person, covers the full day: beach bed and umbrella, the
sea safari boat journey, a buffet dinner, live entertainment, and soft drinks.
The site presents the day in four moments, from the water to the evening camp.

## How it works

The site is a single Next.js app. Pages are rendered on the server, the booking
and contact forms call API routes, and those routes read and write a database
through Prisma. Payment runs through Stripe, and a booking only becomes confirmed
when Stripe sends back a verified webhook.

```
Browser  ->  Next.js pages and API routes  ->  Prisma  ->  database
          <-                                 <-
Stripe   ->  webhook  ->  booking confirmed  ->  email sent
```

## What you need

- Node.js 18.18 or newer
- npm

No database server is needed for local work. The project uses SQLite, which is
just a file on disk.

## Run it

Open a terminal in the project folder.

Install once:

```powershell
npm install
```

Create your local settings file:

```powershell
Copy-Item .env.example .env
```

Create the database and fill it with bookable dates:

```powershell
npm run db:push
npm run db:seed
```

Start the site:

```powershell
npm run dev
```

Now open http://localhost:3000 in your browser. The homepage, the booking page at
`/checkout`, and the contact page at `/contact` all work right away. The seed adds
two check-in times a day for the next three weeks.

With no Stripe or email keys set, the site still runs. Bookings are saved as
pending, and email confirmations are written to the server console instead of
being sent.

## Add Stripe and email (optional)

Open `.env` and fill in the keys you have.

| Setting | What it does |
|---|---|
| `STRIPE_SECRET_KEY` | turns on Stripe payment |
| `STRIPE_WEBHOOK_SECRET` | verifies the webhook that confirms a booking |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | the public key the browser uses |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | send real confirmation emails |
| `EMAIL_FROM` | the from address on those emails |

Restart the dev server after you change `.env`.

## Build for production

```powershell
npm run build
npm run start
```

For production, point `DATABASE_URL` at a PostgreSQL database and change the
`provider` in `prisma/schema.prisma` to `postgresql`.

## Folders

| Folder | What is inside |
|---|---|
| `src/app/` | the pages and the API routes |
| `src/components/` | the header, footer, hero and FAQ |
| `src/lib/` | site content, database, Stripe and email helpers |
| `prisma/` | the database schema and the seed script |
| `public/assets/` | the images, video and fonts |

## Pages and API

| Path | What it is |
|---|---|
| `/` | the homepage |
| `/checkout` | pick a date and time, enter details, reserve |
| `/contact` | contact and support form |
| `POST /api/bookings` | create a pending booking, with a capacity check |
| `GET /api/slots` | list upcoming dates and remaining places |
| `POST /api/enquiries` | save a contact message |
| `POST /api/webhooks/stripe` | the only place a booking becomes confirmed |

## Notes

A booking is created as pending and holds a place in its slot. The capacity check
runs inside a database transaction, so a slot cannot be overbooked. Payment and
the final confirmed status come through the Stripe webhook, which checks the
signature before it changes anything.
