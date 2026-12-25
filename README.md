# TagRook-Gaming_Branding_Toolkit

Build a gaming identity with five free browser tools. Try a gamertag or clan name, take it into the mascot editor, and reuse the artwork in banners and Twitch panels. Brand sets generate four starting points at a time.

![TagRook artwork](public/hero.webp)

## Development

Use Node 24 and npm. Run `npm ci`, then `npm run dev`. Run `node tests/free.mjs` for the route, structured data and feedback checks. Run `npm run build` for the production build.

- The browser editors, fonts, templates and image assets live in `public/`.
- `pages-html/` contains the page shells. The worker renders metadata, navigation, guides, help and policy pages using `worker/site.js` and `worker/content.js`.
- Browser storage holds designs and uploaded artwork. Guest and authenticated profiles have separate storage. There is no cross-device sync.
- Guest tools work without billing or sign-in. The hosted version uses ChatGPT sign-in and a D1 binding named DB for issue reports. Local development has no live login provider. Apply the SQL migrations in order for a new hosted database. The first migration preserves compatibility with the earlier private beta.

## Deployment

This repository is a source snapshot. The deployment project identifier, credentials and user data are excluded. GitHub Pages alone cannot run the worker. Configure the target host before deploying. It must strip all incoming oai-authenticated-user-* headers and inject verified identity only through its trusted gateway. Disable account and report routes on hosts without that gateway. Never expose the raw worker directly.

Ad scripts are off. See [ADS.md](ADS.md) for the publisher verification settings. Keep bundled font and plugin licenses with their respective files.

## Vercel

Import the repository root with the Other preset. The vercel.json file skips dependency installation and builds a static copy with Node 24. Run `node scripts/vercel.mjs` locally to check the generated output in out/. Keep Vercel system environment variables enabled for the production canonical URL and sitemap. Optionally set SEARCH_CONSOLE_TOKEN for URL-prefix ownership verification and redeploy.

This build publishes only guest tools and static pages. Accounts and issue reports open the existing ChatGPT Sites studio. Storage stays separate per origin. Advertising is disabled. Only use Hobby for a personal, non-commercial project.
