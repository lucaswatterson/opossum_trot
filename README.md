# Opossum Trot

A static nursery storefront preview built with HTML, CSS, and JavaScript.

**Preview:** https://lucaswatterson.github.io/opossum_trot/

## Local preview

Run `python3 -m http.server 8000` from this folder and visit http://localhost:8000.

The committed HTML is ready to serve without a build step. Shared page templates and draft content live in `scripts/build.py`; run `python3 scripts/build.py` after editing them. Styling and browser interactions live in `assets/site.css` and `assets/site.js`.

## Pages

- About homepage
- Wildlife Trees: chestnut and persimmon
- Landscape Trees: pawpaw
- Phytotherapeutics: mimosa
- Preview shopping bag

## Appearance

Use the sun/moon button beside the bag to switch between light and dark mode. The original light design is the default; the chosen mode is saved in browser storage and applied before page rendering on later visits.

## Mockup boundaries

The About story and editorial copy are adapted from Zac’s account of the property, planting history, orchard practices, and mission. Geographic details remain omitted at the owner’s request. Prices, stock status, and plant sizing are still drafts. Product illustrations are explicitly labeled placeholders. Product species and varieties require confirmation. The phytotherapeutics product format also requires confirmation; no medical claims are made. `zac@example.com` is an intentional placeholder contact supplied for this mockup.

The bag uses local browser storage; it accepts no payments and creates no orders. Checkout, live inventory, shipping, and backend work are future phases. Search indexing is disabled while this is a mockup.

The supplied photographs are optimized web copies with EXIF, XMP, and IPTC metadata removed. The property location and original photo paths are not published. Do not commit source photographs with location metadata.

The homepage uses a still-photo hero. A future drone video can replace the hero media while retaining the image as its poster and reduced-motion fallback.

## Deployment

GitHub Pages serves the root of the `main` branch. Push a change to `main` to publish an update. No third-party packages, external fonts, tracking scripts, or image services are required.

## Verification

Run `python3 scripts/check.py` to check local page links, images, and photo metadata. Run `node --check assets/site.js` for JavaScript syntax validation.
