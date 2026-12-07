# Accentra Accounting on Vercel

## Run locally

Use Node.js 22.13 or newer. From this directory, run `npm ci` and `npm run dev`. Open http://localhost:3000. For a production build, run `npm run build` and then `npm start`.

## Deploy

Commit the extracted files at the root of a GitHub repository. Import it into Vercel with the **Next.js** framework preset and keep the default build and output settings. The project uses a Node.js route for consultation submissions.

Set these environment variables in Vercel before deploying. For local form testing, put them in a git-ignored `.env.local`.

| Variable | Value |
| --- | --- |
| `SITE_URL` | The public HTTPS origin for canonical links, such as `https://example.com`. Optional when Vercel provides a deployment hostname. |
| `CLOUDFLARE_ACCOUNT_ID` | The Cloudflare account that owns the D1 database. |
| `CLOUDFLARE_D1_DATABASE_ID` | The database ID. |
| `CLOUDFLARE_D1_API_TOKEN` | A server-side Cloudflare API token scoped to the D1 account with D1 Write permission. |

For a new database, apply `drizzle/0000_wise_clea.sql` once in the D1 console to create the consultations table. For an existing database with that table, use its ID and skip the migration. The form stores submissions in D1. Without those credentials, submissions return a service error.

After connecting a custom domain in Vercel, set `SITE_URL` to the final origin and redeploy.


### Consultation notifications

Set the server-only `CONSULTATION_ALERT_WEBHOOK_URL` on Vercel to an approved automation endpoint that sends your internal email alert. After D1 confirms the save, the route posts a JSON event containing `event: "consultation.received"` and the request `id`. The alert receives the reference only. The inquiry fields stay in D1. Use the reference to find the inquiry, and review Vercel logs for failed delivery.
