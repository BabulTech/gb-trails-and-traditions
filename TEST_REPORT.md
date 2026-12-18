# Test report

## Run the checks

```sh
npm run lint
npm run typecheck
npm run build
npm run test:site
```

The production build exports to `out/`. The test script starts a local static file server and checks exported internal links and image references. It uses Playwright with Microsoft Edge on Windows when installed, or Playwright Chromium. Screenshots and machine-readable results are saved under `output/playwright/`.

## Interaction coverage

- Responsive layouts at 320, 360, 390, 768, 1024, 1440 and 1920 CSS pixels. Major pages have screenshots at 390 and 1440 pixels.
- Mobile menu, keyboard skip link and destination filters.
- Tour filtering and package comparison.
- Rental category filters, Prado reference angles, invalid date range and rental enquiry text.
- Cuisine filters, meal quantities and meal enquiry text.
- All eight planner steps, inline validation, draft restoration, sample estimator and combined enquiry text.
- Gallery keyboard controls and focus restoration, plus reduced-motion settings.
- Automated axe WCAG 2.1 A/AA checks on the homepage, main catalogues, planner and gallery.

Owner-supplied details are still required to validate real WhatsApp delivery, availability, prices and fleet specifications. Local lab audits do not establish real-world interaction latency. See `ASSET_CREDITS.md` for photography sources and `CONTENT_GUIDE.md` for publication steps.
## Results

The lint and production type checks passed. The responsive and interaction suite checked 107 exported HTML files and 70 linked image variants. It reported zero browser console errors and zero automated axe violations on the seven audited routes.

The homepage mobile Lighthouse run on the compressed local preview produced performance 80, accessibility 100, best practices 100 and SEO 66. LCP was 1.8 seconds and CLS was 0 in that run. Performance and SEO scores were below the brief’s targets. The preview intentionally blocks indexing while the production site URL is unset. Recheck Lighthouse against the configured public deployment.

Artifacts are in output/playwright and output/lighthouse.
