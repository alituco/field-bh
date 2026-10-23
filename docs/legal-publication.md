# US Season 0 legal publication

The current public policies are the approved publication copies effective
November 21, 2026 for Fieldrush LLC's US adult Season 0 service. The website does
not record acceptance merely because someone visits a policy page. Account and
booking acceptance is handled by the paired player app and backend changes.

## Routes and preserved copies

| Route | Publication version |
| --- | --- |
| `/privacy` | `FR-PRIVACY-2026-11-21-V1` |
| `/terms` | `FR-TERMS-2026-11-21-V1` |
| `/participation` | `FR-PARTICIPATION-2026-11-21-V1` |
| `/refunds` | `FR-REFUNDS-2026-11-21-V1` |
| `/participation#recording-notice` | `FR-RECORDING-2026-11-21-V1` notice; also archived separately |
| `/support` | Manual booking, privacy, media, and safety request instructions |
| `/delete-account` | Public deletion request instructions and limitations |
| `/legal` | All versions, current pages, and download links |
| `/legal/versions/<version>` | Permanently identified publication page |
| `/legal/versions/<version>.md` | Exact UTF-8 publication bytes |

`/waiver` redirects permanently to `/participation#participation-waiver`.
`/recording` redirects permanently to `/participation#recording-notice`.

The five Markdown files and `manifest.json` under `public/legal/versions/` are
the publication source. The manifest records each SHA-256. The generated
`app/lib/legal-documents.json` feeds the rendered pages with the exact same
text. Do not silently edit an already published version. Publish an explicitly
identified new version and retain earlier files and permalinks. The paired
backend archive must preserve these same bytes and hashes.

Run `npm run legal:generate` after adding an intentionally new publication
version. `npm run legal:check`, which also runs before a production build, fails
if the documents, manifest hashes, or generated content disagree. The publication
test pins the approved V1 hashes so changing all three files does not silently
replace the approved copies.

## Release coordination

1. Check that the protected backend archive contains these exact versions and
   hashes and that new account/booking acceptance records the applicable copies.
2. Validate the app's separate participation and required recording/media
   acknowledgments. The website and email subscription do not substitute for
   those acknowledgments.
3. Validate signed-in access for full-match live streams and replays before
   claiming the recorded audience restriction is enforced. Public promotional
   excerpts and exported clips have a separate approved scope.
4. Publish the website through its usual reviewed deployment process and check
   the routes, archived downloads, redirects, and links on the deployed origin.
5. Verify that `hello@fieldrush.gg` is monitored for support, privacy, media,
   and deletion requests. These pages open an email draft and explain identity
   verification and manual processing; they never claim to have submitted or
   completed a request.

The website does not change payment amounts, reliability deposits, retention
jobs, media access controls, or saved booking entitlements. The publication
preserves stronger refund rights already saved with an existing booking and
applies the new personal-injury review language prospectively.

## Launch subscription and retained Bahrain pages

The existing `launch-updates-v1` notice remains at `/launch-updates/privacy`.
All four homepage email signup consent links and the confirmation page point
there. Current product-policy links point to `/privacy`. No launch subscription
consent or database value is rewritten by this change.

The primary Fieldrush homepage, About page, and new legal navigation do not
link to `/pricing` or `/waitlist`. Those older routes remain reachable by direct
link and through the older venue/header/footer navigation. Their content is
explicitly Bahrain-specific: the waitlist hero names Bahrain, prices are labeled
as Bahraini dinars (BHD), and the old footer says “Starting in Bahrain” and
“Private development · Bahrain.” Their prices and deposits are unchanged.

These pages are not the US adult Season 0 offer. The legacy waitlist's visible
eligibility says 16+, while its existing application validation accepts ages
12–100. The new US policy applies to adults 18+. The legacy eligibility mismatch
is pre-existing and requires its own Bahrain pilot decision before reopening
that offer. The older footer's policy links now open the clearly labeled US
policies; they should not be treated as publication of new Bahrain terms.

## Local validation

```sh
npm run legal:check
npm test
npm run typecheck
npm run lint
npm run build
npm run build:cloudflare
```

The rendered review checks the current policy pages, all five archived pages,
support/deletion pages, retained email notice and confirmation, and the homepage
and About page at 390px and 1440px. It verifies the full legal text against the
source Markdown, archived download hashes, redirects and anchors, unknown-version
404, homepage consent links, browser errors, and horizontal overflow.
