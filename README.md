# Fieldrush public website

The public website for `fieldrush.gg`, covering Fieldrush, the Season Zero
waitlist, and venue partnerships.

The site serves English only. The former `/ar` routes and language switcher have
been removed. Waitlist submissions and responses do not use a language field.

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
npm test
npm run typecheck
npm run lint
npm run build
npm run build:cloudflare
```

## Waitlist configuration

Copy `.env.example` to `.env.local` and configure:

- `FIELD_ENVIRONMENT`: explicitly `staging` or `production`.
- `SUPABASE_URL`: the matching exact Field Supabase project origin.
- `SUPABASE_SERVICE_ROLE_KEY`: server-only key used by the waitlist route.

Use Field Staging for local previews:

```dotenv
FIELD_ENVIRONMENT=staging
SUPABASE_URL=https://nfdkdhdevpstfspazbfn.supabase.co
```

Use Field Production only in the production Vercel environment:

```dotenv
FIELD_ENVIRONMENT=production
SUPABASE_URL=https://zjsjuuhborxrlmdcpvlj.supabase.co
```

The route rejects missing, unknown, cross-environment, lookalike, credentialed,
non-HTTPS, or non-default Supabase origins before creating an admin client. It
also cross-checks Vercel's system `VERCEL_ENV`: Production accepts only Field
Production, while Preview and Development can never use production.

Scope the production `SUPABASE_SERVICE_ROLE_KEY` to Vercel **Production**
only. Do not expose it to Preview or Development. Preview submissions may stay
disabled, or use a separately scoped Field Staging key when a writable preview
is intentionally required.

The waitlist endpoint is validated, rate-limited, protected by a honeypot, and
stores contact details in the private `season_zero_waitlist` table. Anonymous
and authenticated clients have no direct table access.

## Contact

`hello@field.bh` is the single public contact address. The venue form opens a
prefilled message to that address.
