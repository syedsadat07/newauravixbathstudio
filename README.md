# Auravix Bath Studio

Website for Auravix Bath Studio: designer tiles, wall lights and pendant lights, plus complete bathroom renovation.

A static site (HTML, CSS, vanilla JS) with no build step.

## Run locally

```
node serve.js
```

Then open http://localhost:5173.

## Structure

- `index.html`: page markup
- `css/styles.css`: styles (brand palette in `:root`)
- `js/data.js`: products, collections, lookbook, studios and hero slides
- `js/main.js`: interactions (carousel, shop filters, quick view, wishlist, booking flow)
- `js/water-ripple.js`: WebGL water-ripple buttons used in the navbar. Any `<button data-water>` becomes one
  (`data-water-shape="pill|circle|rounded"`; colours come from the `.water-gold` / `.water-sand` classes in `css/styles.css`).
  It is generated from `js/src/water-ripple.ts`; after editing that file, run `node scripts/build-water.mjs` (Node 22.13+).
- `js/lamp-rail.js`: the interactive pendant-lamp rail under "Explore by Collection" (hover to light, drag along the
  track, click to lift and dim; a swipe carousel on phones). Lamps are `AVX.pendants` in `js/data.js`.
  Generated from `js/src/lamp-rail.ts` by the same `node scripts/build-water.mjs`.
- `RESEARCH.md`: competitive UX research notes

## Bookings → Google Sheets

Bookings from the "Book Your Slot" screen can be saved to a Google Sheet via a free Apps Script web app.
Follow [GOOGLE-SHEETS-SETUP.md](GOOGLE-SHEETS-SETUP.md); the script is in `google-apps-script/Code.gs`,
and the URL goes in `CONFIG.bookingsEndpoint` in `js/main.js`.

## Before launch

- Connect the enquiry forms to a CRM, email or Google Sheet (see the `TODO` in `js/main.js`)
- Set your WhatsApp number in `CONFIG.whatsapp` in `js/main.js`
- Replace the placeholder prices, studio locations, reviews and brand names with real ones
- Swap the Unsplash stock photos for your own photography
