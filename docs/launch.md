# Vendors.ca launch record

## Buyer information and evidence

| Public information | Source and limits |
| --- | --- |
| Ownership | The owner confirmed **Vendors Canada Inc.** on November 30, 2026. The About and Privacy pages name the company. The public privacy form delivers to its internal operations inbox. |
| Canada-wide requests | The site accepts enquiries in all 13 provinces and territories. The [geographic manifest](../public/data/places/manifest.json) identifies the editions and checksums used for community lookup. A named community or a municipal tender does not establish a local service route. |
| Local fulfilment | Keep the operator’s written confirmation, private contact, service, municipality, limits, verification date and review date in the private operations record. Publish only the approved scope and bilingual wording in [the coverage register](../data/approved-coverage.json). Expired records revert to an availability enquiry. |
| Buyer guidance | Oshawa C2026-094 master, PDF pp. 3 and 44–51, and proposal form pp. 2–6 inform the purchasing checklist. Brampton RFI2026-356, PDF pp. 11–14, informs the comparison of self-service food formats and pilots. These sources concern buying requirements. There is no municipal endorsement, award or installation claim. |
| Concession procurement | [Surrey RFP 1220-030-2026-074](https://www.surrey.ca/business-economy/tenders-rfqs-rfps/snack-food-beverage-vending-services) informs the distinction between vending sales, case supply to staffed counters and sponsorship. Pricing, targets and responsibilities are agreed for each buyer. |
| Brand and imagery | The owner supplied and selected the boxed VENDORS.CA wordmark and emblem for this site. Production assets live in [public/brand](../public/brand). The service, metro and town scenes were generated for this project. They illustrate service arrangements. Use a documented location, client permission and photographer rights before describing a photo as an actual installation. |

The initial brief and market review link to the research used for product and content decisions. [Project brief](../MASTER_PROMPT.md) · [Competitive research](market-review.md)

## Enquiries and release checks

The intended lead destination is the authenticated `/operations` inbox. A public reference indicates that the application has stored the request. The owner assigns the next action there. Referrals require the recorded consent and a named recipient. Privacy enquiries have a direct-only route.

Run `node --import ./scripts/sites-env.mjs scripts/verify-intake.mjs` from the checkout for an isolated Worker, migration and inbox check. For a production receipt check, send one labelled direct-only QA request, compare the same reference in the owner inbox and close it without partner handoff. Keep customer identities, authentication details and private inbox screenshots out of Git.

The public search entry point is [the sitemap](https://vendors.ca/sitemap.xml), advertised in [robots.txt](https://vendors.ca/robots.txt). Sitemap publication, a search engine acknowledging receipt and a search engine indexing a URL are distinct events.

## Rollback

The publication before the expanded buyer tools is Sites version 8, hosted source `1c66522fa2ed01172514572a7d955d5685b4cae4`. Its source tree matches [GitHub commit 7bdc369](https://github.com/GrafovGroup/Vendors/commit/7bdc369202ca0b4f044dee35e97dc5cde2032750). To roll back the application, deploy that saved version to the existing domain and retain the database. The operator-pack migration adds a table. Version 8 can retain newer data, but displaying the new facility fields and editing qualification records requires the newer release.
