# FIELD public website

The public website for `field.bh`, covering the Field product, Season Zero
applications, venue partnerships, and private invitation entry.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production checks

```bash
npm run typecheck
npm run lint
npm run build
npm run build:cloudflare
```

## Private invitation configuration

Copy `.env.example` to `.env.local` and configure:

- `INVITE_CODES`: comma-separated invitation codes, read only on the server.
- `INVITE_REDIRECT_URL`: destination after a valid code.

The invite endpoint is rate-limited per forwarded IP and returns a closed-state
message when no invite codes are configured.

## Application forms

The Season Zero and venue forms currently open a prefilled email for the
applicant to review and send. Route `seasonzero@field.bh`, `venues@field.bh`,
and `hello@field.bh` before public launch, or replace the mail workflow with the
chosen CRM/form provider.

## Content to finalize

Replace the editable Bahrain Operations Lead founder placeholder with the
second founder's approved name, role, and portrait before public launch.
