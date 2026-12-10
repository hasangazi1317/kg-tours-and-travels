# Cloudflare Pages

Use `node build-pages.mjs` as the build command and `dist` as the build output directory. For Direct Upload, build locally and upload only `dist`. The repository root contains private project files. Cloudflare Pages uses the build output directory for publishing. The root `.assetsignore` provides ignore rules for Wrangler Workers Static Assets.

Set these variables in the **Production** environment for the Pages build:

| Variable | Value |
| --- | --- |
| `SITE_URL` | The public HTTPS origin, including the scheme and with no path. |
| `GA4_MEASUREMENT_ID` | Optional public web stream ID, starting with `G-`. Set it to the same ID as the Google tag in GTM so the website can apply GA4 opt-out immediately on withdrawal. |

Without `SITE_URL`, the output uses noindex and disallows crawling. It generates the canonical URL, social image URLs and sitemap when the origin is configured. Keep these settings environment-specific so previews stay out of search and analytics reports. The asset build does not read local environment files.

The production build loads Tag Manager container `GTM-TZDG5RC8` after analytics consent. Configure and publish the Google tag for the intended GA4 stream in this container. Keep ad tags disabled, require the relevant additional consent for any optional tag, and restrict the container to analytics covered by the notice. In the GA4 tag configuration, send a `page_location` without the query string or fragment and avoid collecting enquiry details.

### Search and AI discovery

The repository root `sitemap.xml` lists the live homepage. Set production `SITE_URL` to `https://kgtoursandtravels.com`. The build writes the resolved sitemap to `dist/sitemap.xml` and links to it from `dist/robots.txt`. Publish `dist` as the static assets directory.

The build renders all Hajj package cards into the initial HTML and generates canonical metadata and structured data from the production origin. The website includes a static package comparison, booking answers and public contact paths. Update package data in `packages.mjs` and check the corresponding comparison table and itinerary copy in `index.html` together. The booking desk should verify dates, prices and inclusions before publishing changes.

After deployment, inspect the canonical URL in Search Console and Bing Webmaster Tools and confirm the sitemap points to the production origin. Check the homepage HTML with JavaScript disabled. Use Search Console and Bing AI Performance for visibility checks where the accounts expose those reports.

### Button events in Google Tag Manager

1. Create a Data Layer Variable named `button_id` and a Custom Event trigger for the exact event name `button_click`.
2. Create a GA4 Event tag named `button_click` for the site's stream. Set its `button_id` parameter to the Data Layer Variable. Attach the trigger and require `analytics_storage` under Additional Consent Checks.
3. In Tag Assistant, confirm the tag fires once per button after opt-in, then publish the container and check GA4 DebugView. Register `button_id` as an event-scoped custom dimension for GA4 reporting.

The event contains a fixed button identifier such as `hero_explore_packages`, `package_gold_whatsapp` or `callback_submit`. The callback event records a valid submission attempt to open WhatsApp. The payload excludes form values, prices, button text and destination URLs. Use this custom trigger for the site actions. Disable overlapping generic Click and Form Submission tags and GA4 Enhanced Measurement outbound clicks and form interactions so raw WhatsApp links and form details stay out of analytics.

Before launch, confirm retention and the authorized grievance contact with the business. The website notice describes the observed website flows. After deployment, verify the domain in Search Console using its DNS TXT value, submit the published sitemap and inspect the canonical URL. Import the verified site into Bing Webmaster Tools and confirm its sitemap. Check social previews, browser icons and GA4 Realtime on the live site, including reject and withdrawal tests. Check the Pages dashboard for any analytics or script injection that could bypass the site's consent controls.
