# Fieldrush public website

The public website for `fieldrush.gg`, with the Fieldrush landing page, About
page, and email waitlist signup. Legacy `/waitlist`, `/apply`, and `/invite`
URLs redirect to the homepage signup; `/pricing` redirects to game details and
`/venues` redirects to the Tempe venue section.

The site serves English only. The former `/ar` routes and language switcher have
been removed. Waitlist submissions and responses do not use a language field.

## Current public schedule and offers

- Games kick off every Sunday at 4 PM, during beta and after public launch.
- The app launches November 14, 2026. The first public game is Sunday,
  November 22, 2026 at 4 PM.
- Season 0 is underway. Beta games count toward rankings and prizes.
- Season 0 has $850 in Amazon.com gift cards: outfield players and goalkeepers
  each have a separate $300 pool ($150 / $100 / $50), plus $50 for each of the
  top five eligible referrers. Referral qualification follows `/referral-rules`.
- Players join beta through the email waitlist or by DM to Instagram
  [@playfieldrush](https://www.instagram.com/playfieldrush/). Waitlist email
  registration gets 50% off; no first-game restriction or registration deadline
  has been supplied for the public copy. This website update does not implement
  discount redemption in the player app.
- Recordings and highlights are available. Marketing uses Tempe, AZ / Phoenix
  area consistently.

Keep desktop/mobile markup, sample app screens, navigation, metadata, and signup
messages consistent when updating these facts. Historical legal version IDs and
accepted publication copies are separate from marketing launch dates.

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

The four landing page forms submit to `POST /api/launch-updates`. The server saves
email-only interest in the existing private `public.season_zero_waitlist` table
in **Field Production**. This is the same table read by the production admin's
**Interest** section and the older waitlist route. There is one real signup list.
Saving a signup does not send an email or contact an email provider.

The server calls the service-role-only `save_launch_update` RPC introduced by
`alituco/field-v2` migration
`20261012000600_capture_fieldrush_launch_interest.sql`. New launch entries have
`interest=LAUNCH_UPDATES`, `source=FIELDRUSH_GG`, and no invented name, phone, age,
or position. The table records:

- A unique, normalized email address.
- `launch_updates_consented_at`: the original launch signup time.
- `launch_updates_consent_version`: `launch-updates-v1` for this privacy notice.
- `signup_placement`: `desktop-hero`, `desktop-footer`, `mobile-hero`, or
  `mobile-footer`.

Repeated submissions keep the original consent details. If an address already
has a full waitlist application, the RPC adds launch consent to that same record
without replacing its applicant details, source, or admin status. If a launch
subscriber later completes a player application, the companion
`save_waitlist_application` RPC upgrades that same row and preserves launch
consent, first placement, and admin status. A durable
15-minute database rate limit is shared across server instances. Its temporary
buckets contain keyed IP hashes, not raw addresses or email addresses. The route
also bounds requests, checks origin, uses a honeypot, and times out database
requests. Success is returned only after the save transaction succeeds.

### Production rollout

1. Review and deploy the paired `field-v2` migration through the repository's
   staging and protected production deployment gates.
2. Deploy the paired referee/admin changes. Production admin reads the same
   Field Production table; the **Launch updates** filter includes existing
   applicants who also signed up for updates.
3. In the Vercel site's **Production** environment set:

   ```dotenv
   FIELD_ENVIRONMENT=production
   SUPABASE_URL=https://zjsjuuhborxrlmdcpvlj.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=<existing production server key>
   ALLOW_TEST_LAUNCH_SIGNUPS=false
   ```

   Use a Supabase legacy service-role JWT or secret API key. The key stays on the
   server. Vercel supplies `VERCEL_ENV=production`; do not override it.
4. Deploy this site after configuring those values. Missing configuration or
   migration returns temporary unavailability and never claims to save an email.
5. Submit an address you control from the deployed form, confirm it appears in
   production admin **Interest**, submit it again, and confirm there is one row
   with the original consent time and placement. No email should be sent.

### Preview and local testing

Collection is disabled by default in Preview and Development even if database
credentials exist. For an intentional isolated test, set
`ALLOW_TEST_LAUNCH_SIGNUPS=true`, `FIELD_ENVIRONMENT=staging`, and the exact Field
Staging URL and its server key. Test addresses belong only in staging. Preview
and local deployments can never use the production signup database.

### Manage the list

The email signup privacy notice is at `/launch-updates/privacy`. Removal requests go to
`hello@fieldrush.gg`. The existing admin remains restricted to active admin
accounts. Before sending future launch updates, implement delivery and
unsubscribe handling against this canonical production list.

### Google Ads signup measurement

Production renders the Google tag `AW-18552482202` once from the shared layout.
Local builds and Vercel previews omit it. The exact signup conversion destination
is in `app/lib/google-ads.ts`.

All four homepage forms emit the signup conversion only after an OK API response
with both `joined: true` and `saved: true`. The API adds `saved` only after the
database confirms its transaction; honeypot responses omit it. A Join click,
page view, failed request, or visit to the fallback confirmation URL does not
emit a signup conversion. Blocking Google does not interrupt signup.

The event uses the account snippet's nominal value of USD 1, not purchase revenue.
No email or other form contents are passed to the conversion event, and ad
personalization signals are disabled. The separate `/ad-measurement` notice is
linked from the forms and launch privacy page; historical consent text is preserved.

In Google Ads keep **Sign-up** as Primary with **Count: One** to avoid counting
repeat submissions after the same ad interaction. This does not establish globally
unique people: the database remains the source of truth for unique emails, while
Ads reports attributed conversions. Native submissions with JavaScript disabled
save normally but cannot fire a browser tag. Ad blockers can also prevent reporting.
The tag handles ad-click attribution; no separate GA4 property or Tag Manager
container is required. Website Join clicks are not a separate Ads conversion.

Validate the real tag with Google Tag Assistant after deployment. Automated browser
tests must intercept Google endpoints and the signup API so they neither send test
conversions to Google nor add test addresses to the production list.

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
`hello@fieldrush.gg`. Older Season Zero and venue content uses `hello@field.bh`.

## Season 0 policy destinations

The player app links to `/terms`, `/privacy`, `/participation`, `/recording`,
and `/legal`. `/recording` redirects to `/participation#recording-notice`;
`/refunds` is available from the policy index. The existing newsletter notice
remains unchanged at `/launch-updates/privacy` and its email signup links point
there. The homepage, About page, and their visible layouts are unchanged.

Approved publication copies are preserved under `public/legal/versions/`.
`manifest.json` records each version and SHA-256 hash; the same copies render at
`/legal/versions/{version}` and are downloadable as `{version}.md`. Run
`npm run legal:check` to verify all five fixed copies and generated page content.
Any future policy revision needs a new version identifier and explicit review.

The destination pages do not submit privacy requests, record acceptance, enforce
recording access, or change booking rules. The approved Participation document still calls for separate affirmative
acceptance of the media terms in section 5 and says reading/downloading does not
record acceptance. This links-only UI does not implement those acceptance records.

## Referral promotion rules

The referral promotion has a dedicated page at
`https://www.fieldrush.gg/referral-rules`, also linked from `/legal`.

Edit `public/legal/referral-rules.md` to replace the visible placeholder with the
owner-approved official rules, including its document title. This plain Markdown
file renders in the existing policy-page layout. The Apple non-sponsorship
notice is rendered separately by the page and remains visible when the rules
text is replaced.

The placeholder is not a complete set of promotion rules. Add and check the
actual rules before App Review or public release. It is separate from the
immutable accepted-policy copies under `public/legal/versions/`; this page does
not replace or revise those policies, record consent, or change the referral
program's eligibility, dates, rewards, or payout behavior. The page is excluded
from search indexing and is intentionally not added to the sitemap.
