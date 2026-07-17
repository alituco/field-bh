# FIELD public website

The public website for `field.bh`, covering the Field product, the Season Zero
waitlist, and venue partnerships.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

For the smoothest local preview without development-mode compilation:

```bash
npm run preview
```

## Production checks

```bash
npm run typecheck
npm run lint
npm run build
npm run build:cloudflare
```

## Waitlist configuration

Copy `.env.example` to `.env.local` and configure:

- `SUPABASE_URL`: the Field Supabase project URL.
- `SUPABASE_SERVICE_ROLE_KEY`: server-only key used by the waitlist route.

The waitlist endpoint is validated, rate-limited, protected by a honeypot, and
stores contact details in the private `season_zero_waitlist` table. Anonymous
and authenticated clients have no direct table access.

## Contact

`hello@field.bh` is the single public contact address. The venue form opens a
prefilled message to that address.
