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
- `RESEARCH.md`: competitive UX research notes

## Before launch

- Connect the enquiry forms to a CRM, email or Google Sheet (see the `TODO` in `js/main.js`)
- Set your WhatsApp number in `CONFIG.whatsapp` in `js/main.js`
- Replace the placeholder prices, studio locations, reviews and brand names with real ones
- Swap the Unsplash stock photos for your own photography
