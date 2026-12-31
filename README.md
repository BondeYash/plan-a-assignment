# Full Stack Developer assignment

| Folder | Task | Status |
| --- | --- | --- |
| [`clinic/`](clinic) | 1. Clinic landing page (Next.js) | Done: [live site](https://plan-a-assignment.vercel.app) |
| [`shopify/`](shopify) | 2B. Shop by Occasion section (Shopify) | Done |
| [`REVIEW.md`](REVIEW.md) | 3. Debug and SEO review | Done |

## Task 1: run it locally

Needs Node.js 22 or later.

```bash
cd clinic
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. Without a `DATABASE_URL`, appointments are saved to `clinic/.data/appointments.json`.

| Command | What it does |
| --- | --- |
| `npm test` | Runs the validation, storage and API tests |
| `npm run lint` | Runs ESLint |
| `npm run typecheck` | Checks the types |
| `npm run build` | Builds for production |

### Deploy to Vercel

1. Create a free Neon Postgres database and run `clinic/db/schema.sql` in its SQL editor.
2. Import this repository in Vercel and set the root directory to `clinic`.
3. Add `DATABASE_URL` as an environment variable, then deploy.
4. Only for a custom domain: set `NEXT_PUBLIC_SITE_URL` to it. Otherwise the Vercel production URL is used.

### Lighthouse

Mobile run on the live site: 100 in Performance, Accessibility, Best Practices and SEO.

![Lighthouse mobile scores for the live site](docs/lighthouse-mobile.png)

## Assumptions

- **Storage:** Vercel does not keep files written at runtime, so production uses Postgres. The JSON file is for local development only.
- **Phone:** Indian mobile numbers start with 6 to 9. A leading `+91`, `91` or `0` is accepted and removed.
- **Date:** "Not in the past" is checked against today's date in India. Today is allowed.
- **Message:** optional. All other fields are required.
- **Bookings:** the form sends a request, and the clinic calls to confirm a time.
- **Content:** the address, phone number, hours and reviews are placeholders. The coordinates point to Kothrud in general.
- **Reviews:** left out of the structured data because they are not real.

## Design

- **Idea:** the hero is a mouth that opens on load, and the logo is an "n" for Nilanjana that is also a smiling tooth.
- **Colours:** visitors can pick one of three toothpaste flavours. Each one only changes CSS variables.
- **Motion:** CSS only, with no animation library. It is turned off for people who ask their device for reduced motion.

## What I would improve

- **Spam:** limit requests per visitor and add a bot check. The API is public and has neither today.
- **Duplicates:** the form blocks double submits, but the server does not detect a repeated booking.
- **Alerts:** message the clinic when a request arrives. Today someone has to look in the database.
- **Privacy:** add a privacy notice and delete old requests, because they contain personal details.
- **Automation:** run lint, types and tests on every push, plus browser tests of the booking flow.

## Time and tools

| Task | Build time |
| --- | --- |
| 1. Clinic site | About 1 hour |
| 2. Shopify section | About 30 minutes |
| 3. Review | About 10 minutes |

I built this with an AI coding assistant (Claude Code), which wrote most of the code. I chose the design direction, set up the accounts and reviewed the results.

## Photo

From Unsplash: [treatment room](https://images.unsplash.com/photo-1629909613654-28e377c37b09).
