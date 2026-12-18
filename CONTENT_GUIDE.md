# Edit the site

- Change the business name and catalogue data in `app/content.ts`. Update the corresponding page metadata if renaming the brand.
- Set `NEXT_PUBLIC_WHATSAPP` and `NEXT_PUBLIC_SITE_URL` before rebuilding. WhatsApp enquiry text is URL-encoded when the number is configured.
- Add or remove a tour by updating the package tuples. Use destination names from the destination list and add one itinerary entry per day. Quote tiers are internal itinerary descriptions without fixed prices.
- Add vehicle model references with example passenger count, bag space and terrain. Track the actual fleet separately until vehicle photos, rental terms and inventory are confirmed. The opt-in trip calculator uses the example rates in `app/interactive.tsx`. A commercial rate sheet and verified calculator would require confirmed pricing rules.
- Add regional or Pakistani dishes to the menu data. Confirm each recipe, portion, availability and allergens with the kitchen before publishing commercial information.
- Create a guide by adding a title, original copy and image key. Review sources and date before publication.
- For photos, document the original, photographer, reuse licence and subject in the source manifests. Run `node scripts/import-photos.mjs` for approved Wikimedia assets, then `node scripts/sync-photo-credits.mjs`. Owner-supplied images can be optimised locally and recorded with their corresponding licence details. Use matching desktop and small WebP files. Update the appropriate destination, tour, vehicle or dish record to reference the key.
- Run the build and publish the updated export.

The destination directory covers major Skardu and Baltistan visitor stops and selected wider Gilgit-Baltistan areas. Treat it as an expandable directory and verify details locally before offering commercial itineraries.