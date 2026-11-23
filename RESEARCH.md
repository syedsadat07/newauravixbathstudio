# Auravix Bath Studio — Competitive UX Research

_Researched 23 Nov 2026. Note: the Mobbin MCP is connected but returns "requires a paid plan" for every
search, so this research was done by rendering competitor sites live in a browser instead._

## Sites reviewed

| Site | Category | What it leads with |
|---|---|---|
| makemybath.com (reference) | Turnkey bathroom renovation (India) | "One-stop, hassle-free" + 30-day delivery, 5-yr warranty, EMI |
| bathfitter.com | Bath/shower remodeling (US) | Free quote + design tool, "one-day install", lifetime warranty |
| kohler.com | Premium fixtures brand | Curated collections, designer collabs, in-store design service |
| kajariaceramics.com | Tile manufacturer (India) | Shop tiles by room / finish / size / colour, AR visualiser, image search |
| mandarinstone.com | Premium tile retailer (UK) | Free samples, new arrivals, customer projects, showroom visits |

## Page structure: what they all share

1. **Hero with two CTAs.** The primary CTA is always lead capture ("Book Free Consultation", "Get a Free Quote").
   The secondary CTA is low-commitment ("See Packages", "Start Your Design").
2. **USP chips in the hero.** These are short numbers that reduce risk: 30-day delivery, 5-year warranty, no-cost EMI, lifetime warranty.
3. **A trust/stat strip just under the hero**, for example "55,000 homes", "200+ locations" or "1800+ dealers".
4. **A three-step "How it works"** that turns an intimidating renovation into a simple process.
5. **Before/after slider.** MakeMyBath's drag-to-reveal is the most persuasive proof element in the category.
6. **Testimonials** with first name and city.
7. **FAQ accordion**, which also serves SEO.
8. **A final CTA band** that repeats the primary offer.

## The "paywall" equivalent in this category

Renovation sites don't use subscription paywalls. They gate value behind **lead capture**:

- **Price transparency, partly gated.** MakeMyBath shows "starting from" prices on 3 package tiers (with a
  "Most Popular" middle tier) but keeps the personalised quote behind a site-visit form.
- **Inline lead form** (phone + city + WhatsApp opt-in) placed mid-page, not only in a modal.
- **Gated tools.** Bath Fitter's design tool and Kajaria's AR visualiser let you play, then ask for contact details to save or quote.
- **Free samples** (Mandarin Stone, up to 4) are a soft gate that captures an address and buying intent.
- **Time-boxed offers** (Black Friday banners on Bath Fitter and Kohler) add urgency at the top of the page.

## Patterns compared

| Pattern | MakeMyBath | Bath Fitter | Kohler | Kajaria | Mandarin Stone |
|---|:-:|:-:|:-:|:-:|:-:|
| Lead-form hero CTA | ✅ | ✅ | ◻️ | ◻️ | ◻️ |
| Tiered packages / pricing | ✅ | ◻️ (offers) | ◻️ | ◻️ | ◻️ |
| Before/after slider | ✅ | ◻️ | ◻️ | ◻️ | ◻️ |
| Design tool / visualiser | 3D preview at visit | ✅ | Designer service | ✅ AR | ◻️ |
| Browse by finish/size/colour | ◻️ | by product | by collection | ✅ | ✅ |
| Free samples | ◻️ | ◻️ | ◻️ | ◻️ | ✅ |
| Store / showroom locator | city select | ✅ | ✅ | ✅ | ✅ |
| Promo bar | ◻️ | ✅ | ✅ | ◻️ | ✅ |
| Customer project gallery | lookbook | ✅ | ◻️ | ◻️ | ✅ |

## What the best sites do differently

1. **They sell an outcome before a product.** Renovators sell time, warranty and peace of mind, and products sit
   underneath. Tile and lighting brands sell inspiration first: rooms, trends and projects.
2. **They let you try before you commit.** Design tools and AR visualisers are the strongest differentiators, and
   no renovator in this set combines product browsing with a live visualiser.
3. **They let you browse by attribute.** Kajaria's finish / size / colour browsing makes 4,000+ SKUs manageable.
4. **They make pricing anchored and transparent.** Three tiers with a highlighted middle one, prices for a stated
   standard size, and "+ GST / T&C" stated upfront.
5. **They use low-friction lead capture.** Phone-first forms, a WhatsApp opt-in and a city selector.

## How Auravix Bath Studio uses this

Auravix sits between a renovator and a showroom, so the site combines both playbooks:

- **Hero:** outcome promise + USP chips + two CTAs + an inline "free site visit" card (renovator pattern)
- **Shop the Studio:** tiles, wall lights and pendant lights with filter chips for style, finish and size, plus a
  "Request free sample" action and a moodboard (showroom pattern)
- **Design Your Bath visualiser:** pick a wall tile, floor tile, wall light and pendant, see a live preview and a
  running estimate, then save the design behind a lead form (the gated-tool pattern; nobody in the set combines this with product browsing)
- **Before/after slider, 3-step process, trust stats**
- **Packages:** 3 tiers with "Most Popular", a one-time/EMI toggle and a size-based cost calculator; the full
  itemised quote is gated (the paywall pattern)
- **Lookbook** filtered by style, **testimonials**, **FAQ**, final CTA, floating WhatsApp button and a sticky mobile CTA bar
- **Multi-step consultation flow:** space → style → contact → confirmation, which collects less at each step

## Redesign v2: White Teak direction (23 Nov 2026)

The UI was rebuilt with **whiteteak.com** (India's luxury lighting retailer) as the visual reference:

- Centered serif wordmark (Baskerville-style) with utility links left and search, wishlist and CTA right; category nav row beneath
- Warm brown serif headings over light-weight sans body text (Be Vietnam Pro), square corners, thin hairline rules
- Full-bleed hero carousel with centered caption and a single "Explore" CTA
- "Explore by Collection" grid of large lifestyle photos with uppercase centered captions
- Brand quote band, a "Stores" section (our Experience Studios), a "Bespoke Services" banner (our renovation offer)
- Featured brands strip, SEO copy with "Read more", newsletter in the footer
- Retail patterns: product grid with hover quick-view, wishlist drawer, sort, type filters, search

The visualizer, packages/pricing, calculator and before/after slider were removed at the owner's request.
All imagery is now real stock photography from Unsplash (free licence).
