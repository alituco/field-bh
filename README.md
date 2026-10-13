# Fieldrush public website

The public website for `fieldrush.gg`, with the Fieldrush landing page, About
page, and launch updates signup. The older Season Zero waitlist and venue routes
are also retained in this repository.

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

## Launch updates signup

The landing page forms submit to `POST /api/launch-updates`. Signing up saves an
email address for future launch updates in a dedicated Resend segment. The route
does not send a welcome email or any other email.

The stored signup details are:

- Email address.
- `fieldrush_consented_at`: the original signup time, as an ISO timestamp string.
- `fieldrush_signup_source`: one of `desktop-hero`, `desktop-footer`,
  `mobile-hero`, or `mobile-footer`.

Repeated submissions reuse the contact, retain its original signup details, and
preserve an existing global unsubscribe. The route validates submissions, checks
their origin, uses a honeypot, and limits repeated requests. Email addresses and
provider credentials are not written to application logs.

### Activate production collection

1. In the production Resend account, create a new segment named **Fieldrush Launch
   Updates** and copy its segment ID. Keep signup and segment automations disabled
   so creating a contact cannot trigger a welcome email.
2. Create these two custom contact properties before accepting signups. Both must
   have the **string** type: `fieldrush_consented_at` and
   `fieldrush_signup_source`.
3. Create a server API key with **Full access** (`full_access`) permission; a
   sending-only key cannot manage Contacts. Configure `RESEND_API_KEY` and `RESEND_FIELDRUSH_SEGMENT_ID` in
   Vercel's **Production** environment only. Use the ID from step 1. These are
   server-only variables; do not add a `NEXT_PUBLIC_` prefix.
4. Deploy the change after setting the variables.
5. Submit an email address you control through the deployed page. Verify it
   appears in the **Fieldrush Launch Updates** segment with both properties.
   Submit that address again and verify there is still one contact and its
   original properties remain. Confirm that no email was sent.

Production activation requires this deployed check with real credentials. Local
tests alone do not verify that Resend actually stores a contact. The route does
not call Resend during a build and reports an unavailable signup if its required
configuration is missing.

Resend's [Create Contact API](https://resend.com/docs/api-reference/contacts/create-contact)
documents contact properties, segment membership, and global unsubscribe status.
Use the [contact properties guide](https://resend.com/docs/dashboard/contacts/properties)
and [segment management guide](https://resend.com/docs/dashboard/contacts/manage-segments)
for dashboard setup.

### Preview and local collection

Leave signup disabled by keeping Resend preview variables empty, or configure
`RESEND_PREVIEW_API_KEY` and `RESEND_PREVIEW_FIELDRUSH_SEGMENT_ID` from a separate
Resend account used only for testing. Create the same two string properties and
a test Fieldrush segment there. Scope those variables to Vercel **Preview** and
**Development**, or place them in an untracked `.env.local`.

Resend contacts and their unsubscribe status are global within an account, so a
different segment in the production account does not isolate preview writes.
Preview and local requests only use the preview variable pair. The production
pair is selected only when Vercel supplies `VERCEL_ENV=production`; do not set
`VERCEL_ENV` manually in `.env.local`.

### Manage the list

The signup privacy notice is at `/privacy`. Handle list removal requests sent to
`hello@fieldrush.app` by removing the address from the Fieldrush segment and its
Fieldrush signup properties. Review other segment memberships before deleting
an account-wide contact, and retain unsubscribe preferences where needed.

Before sending future launch updates, configure and verify the sending domain
and an unsubscribe mechanism. Sending launch emails is a separate activation
step.

## Legacy Season Zero waitlist configuration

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

The Fieldrush landing page, About page, and signup privacy notice use
`hello@fieldrush.app`. Older Season Zero and venue content uses `hello@field.bh`.
