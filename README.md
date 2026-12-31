# Full Stack Developer assignment

| Folder | Task | Status |
| --- | --- | --- |
| [`clinic/`](clinic) | 1. Clinic landing page (Next.js) | Built, not deployed yet |
| `shopify/` | 2B. Shop by Occasion section (Shopify) | Not started |
| `REVIEW.md` | 3. Debug and SEO review | Not started |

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
| `npm test` | Runs the validation tests |
| `npm run lint` | Runs ESLint |
| `npm run typecheck` | Checks the types |
| `npm run build` | Builds for production |

### Deploy to Vercel

1. Create a free Neon Postgres database and run `clinic/db/schema.sql` in its SQL editor.
2. Import this repository in Vercel and set the root directory to `clinic`.
3. Add `DATABASE_URL` and `NEXT_PUBLIC_SITE_URL` as environment variables, then deploy.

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

## Photo

From Unsplash: [treatment room](https://images.unsplash.com/photo-1629909613654-28e377c37b09).
