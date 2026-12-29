# Accentra Discovery Call integration

Status: implementation branch, not production enabled. Native Zoho Calendar and Meeting connections are present, but the event provider dropdown still shows None. Do not enable bookings until a real appointment confirms meeting generation, conflict exclusion and email delivery.

## Vercel configuration

Keep all secret values in Vercel environment variables. Never place them in the browser, chat, git, or NEXT_PUBLIC variables. Create a Zoho India OAuth client and authorize zohobookings.data.CREATE through the official server-side OAuth flow. Native Bookings integrations do not provide these credentials to the website.

Required: ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, ZOHO_REFRESH_TOKEN (or ZOHO_SEALED_REFRESH), CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_D1_DATABASE_ID, CLOUDFLARE_D1_API_TOKEN, TURNSTILE_SECRET_KEY, NEXT_PUBLIC_TURNSTILE_SITE_KEY, DISCOVERY_ORIGIN (exact HTTPS origin, no trailing slash).

Apply db/discovery.sql to the existing Cloudflare D1 database. Configure Turnstile for the deployed hostname; the widget uses action discovery. Set ZOHO_DAILY_API_BUDGET to the confirmed subscription allocation minus reserve for administration. Default 200 stays below the documented Free limit. Current Zoho account is a trial, not a verified ongoing paid subscription.

DISCOVERY_ENABLED must stay unset until configuration and live acceptance checks are finished. Missing configuration returns 503 without fabricated slots or successful confirmations. The website falls back to contact details, not the unverified native booking embed. Keep production disabled; this change does not deactivate the externally hosted Zoho portal. Enable on a controlled Vercel preview first. Avoid changing global Zoho URLs/region; this integration is for the India account.

## Architecture

/book-a-meeting embeds the original approved layout in a same-origin document to preserve its styles independently of the website CSS. No sample scheduling code is shipped. The document calls same-origin Next.js routes. Availability is requested from Zoho by India business date, normalized to UTC, filtered against 2-hour notice, 60-day horizon and 23:59 cutoff, and displayed through IANA visitor zones. D1 caches availability for five minutes; concurrent reads in one warm instance share a request, and every booking rechecks Zoho without cache. Availability is limited to 12 requests per hour per forwarded client IP, booking to 8 verified requests per hour, and the account-level API budget remains a hard limit. Verify Vercel’s forwarded IP and configure edge abuse controls before launch. A 401 on an availability GET refreshes and retries once; appointment POSTs are never retried automatically.

A D1 unique host lock serializes bookings from this website across Vercel instances. Zoho is still authoritative for native bookings and calendar conflicts. Validate concurrency against native Zoho before launch. Request IDs and payload fingerprints prevent resubmitting the same confirmed request. There is no automatic retry of a booking POST. An uncertain response holds the lock until operator reconciliation, favoring no duplicate bookings over availability. Check Zoho for the requested slot and confirmation email, update discovery_requests with the verified outcome, then release only its matching discovery_host_lock row. Do not blindly clear locks or retry uncertain bookings.

The confirmed result uses Zoho's returned customer summary URL for meeting details, calendar download, rescheduling and cancellation. These actions currently open Zoho. Direct inline meeting URLs are not mapped because the documented booking response has no guaranteed join-link field. This limitation must be reviewed during the live test. Email templates in the design preview have not been installed in Zoho.

Current native business hours end 23:55 because the picker only offered five-minute increments. Resolve this or accept the conservative cutoff explicitly before launch. Server filtering never allows a meeting beyond 23:59. Native 15-minute postbuffer and 45-minute start interval may reduce final availability.

## Acceptance checks

Run node --test tests/*.test.mjs, the complete Next.js production build, and responsive browser tests. Current automated tests cover scheduling boundaries, supported Zoho time formats, DST and safe link handling; they do not prove live integration.

Using an internal email, book a real appointment on the preview; verify calendar event, unique Meeting URL, both notifications and required custom fields. Attempt the same slot from two clients and from native Zoho simultaneously. Confirm existing events and blocked dates disappear. Test 2h/60d boundaries and final evening slots. Reschedule and cancel via returned customer summary URL, verify calendar and reminders update. Test 401/token refresh, provider outage, malformed response, Turnstile expiry, double-click and lost response. Reconcile and cancel test bookings. Verify the host's real subscription and quota before enabling production.

Operational maintenance: monitor the host lock and alert an operator when a request stays unresolved beyond the agreed response time. Inspect `SELECT l.host,l.request_id,r.status,r.slot,r.created_at FROM discovery_host_lock l LEFT JOIN discovery_requests r ON r.id=l.request_id;` in D1; a missing request row is an orphan that also needs reconciliation. Check Zoho and the calendar before correcting any row. Expire counters with `DELETE FROM discovery_rate_windows WHERE bucket < ?` using an agreed UTC hour bucket cutoff, remove expired cache/budget rows and old confirmed request records according to the business retention policy. Never purge unresolved requests or active host locks. Do not log request bodies, customer details, OAuth tokens or customer summary URLs.
