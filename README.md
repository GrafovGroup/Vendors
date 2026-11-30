# Vendors.ca

Vendors.ca takes commercial vending requests across Canada. Visitors can explore 19 service families, search for a community across all 13 provinces and territories, and send site details in English or French. Use `?lang=fr` on public pages for French. Each service guide links to a request with that service preselected.

## Operations

`/operations` opens the private request inbox. Sign in with username `owner` and the `VENDORS_OPERATIONS_KEY` password. Use a random secret of at least 32 characters, set in the hosting environment. For local development, put the value in a private, Git-ignored `.dev.vars` file.

Each request records its reference, consent version, contact details, service and intent. Partner sharing is optional. Use the geography-review view for locations entered manually. Choose in-house delivery, subcontracted service, a paid referral, or a no-fee referral and assign the responsible partner. After assignment, the inbox can prepare an email for you to review, address, and send. Partner applications and customer inquiries remain separate. Check the inbox for new submissions.

Institutional buyers can submit a multi-facility schedule, download the English or French Excel workbook, and calculate service and pilot results from the [procurement guide](https://vendors.ca/procurement). The catalogue includes beverage case delivery and cooler service for staffed concessions. The private inbox links to `/operations/operator-pack` for operator qualifications and reference permissions. The [privacy enquiry form](https://vendors.ca/privacy#contact) sends directly to the owner inbox. See the [launch record](docs/launch.md) for evidence, intake verification and rollback.

## Local development

The [tender board](https://vendors.ca/tenders) lists bilingual buyer-reviewed notices from `data/tender-notices.ts` and checks CanadaBuys open data on demand every six hours. Update the buyer record and review date when the issuer posts an amendment. Deadlines include local time and offset. Run `node --experimental-strip-types scripts/verify-tender-feed.mjs` to check the feed parser, platform filters and cache.

Use Node.js 22.13 or newer. Run `npm run install:ci`, then `npm run build`. On a fresh local database, apply the migrations in order before trying the forms. For an existing local database, apply only previously unapplied files.

```sh
for migration in drizzle/[0-9]*.sql; do
  node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file "$migration" || break
done
npm run dev
```

The hosted Worker uses the `DB` binding declared in `.openai/hosting.json`. Sites applies the tracked migrations on deployment. Local test records remain in `.wrangler/state`.

## Catalogue and service areas

The bilingual catalogue lives at `/services`, workplace guides at `/industries`, and the national community finder at `/coverage`. Stable product IDs in `lib/services.ts` link service pages, intake and saved requests. Province and territory pages accept a `place` ID and an optional `service`. The finder carries the official name, province, place ID, language and selected service into intake. A visitor can enter an unlisted community manually or continue with a postal code. Postal codes alone do not establish a municipality or service route.

The geographic files in `public/data/places` are public place records. Source editions, attribution and record counts travel with the data. Operational availability is stored separately. `data/approved-coverage.json` starts empty. A dated public record has `province`, `placeId`, `service`, `status` (`confirmed`, `conditional`, or `unavailable`), `verifiedOn`, `reviewBy` (ISO calendar dates), and approved public `en` and `fr` wording. Use one current record per place and service, based on an actual route confirmation. Keep partner details and contracts private. Unconfirmed and expired entries accept inquiries for review. Canonical public URLs target `https://vendors.ca`; domain and public hosting configuration are separate from the repository.
