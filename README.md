# GB Trails & Traditions

A statically exported travel, transport and cuisine website focused on Skardu and Gilgit-Baltistan.

## Run locally

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For a production preview, run `npm run build` then `npm run preview` and open http://127.0.0.1:4173.

## Configure the business

Edit the brand and content in `app/content.ts`. Create `.env.local` based on `.env.example` with the operator’s WhatsApp number in international digits and the final origin (such as `https://example.com`). Rebuild after changing either value. A configured origin enables canonical URLs, sharing images, a populated sitemap and crawl access. The default configuration is intended for local review.

The catalogue contains draft tour proposals, reference vehicle categories and enquiry-only meals. Confirm the fleet, conditions, prices, supplier terms, menu, allergens and contact details before launch.

## Deploy

Run `npm run build` and publish `out/`. For Cloudflare Pages and Netlify set the build command to `npm run build` and the output directory to `out`. For Vercel import the Next.js project with its static-export configuration. For a conventional host upload the contents of `out` to the web root and enable directory index serving. GitHub Pages can serve the build from an origin root, such as an owner site or custom domain. Repository subpaths need a base-path and asset/link changes before publishing.

See [research](RESEARCH.md), [the design system](DESIGN_SYSTEM.md), [asset credits](ASSET_CREDITS.md), [content editing](CONTENT_GUIDE.md) and [tests](TEST_REPORT.md).