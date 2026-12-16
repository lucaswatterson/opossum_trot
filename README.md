# Opossum Trot

A static nursery storefront preview built with HTML, CSS, and JavaScript.

**Site:** https://opossumtrot.com/

## Local preview

Run `python3 -m http.server 8000` from this folder and visit http://localhost:8000.

The committed HTML is ready to serve without a build step. Shared page templates and draft content live in `scripts/build.py`; run `python3 scripts/build.py` after editing them. Styling and browser interactions live in `assets/site.css` and `assets/site.js`.

## Pages

- About homepage
- Wildlife Trees: chestnut and persimmon
- Landscape Trees: pawpaw
- Botanicals: mimosa and American Black Elderberry
- Preview shopping bag

## Appearance

Use the sun/moon button beside the bag to switch between light and dark mode. The original light design is the default; the chosen mode is saved in browser storage and applied before page rendering on later visits.

## Mockup boundaries

The About story and editorial copy are adapted from Zac’s account of the property, planting history, orchard practices, and mission. Geographic details remain omitted at the owner’s request. Prices, stock status, and plant sizing are still drafts. Product illustrations are explicitly labeled placeholders. Product species and varieties require confirmation. The botanicals product format also requires confirmation; no medical claims are made. Customer inquiries go to `zac@opossumtrot.com`.

The bag uses local browser storage; it accepts no payments and creates no orders. Checkout, live inventory, shipping, and backend work are future phases. Search indexing is disabled while this is a mockup.

The supplied photographs are optimized web copies with EXIF, XMP, and IPTC metadata removed. The property location and original photo paths are not published. Do not commit source photographs with location metadata.

The homepage uses a still-photo hero. A future drone video can replace the hero media while retaining the image as its poster and reduced-motion fallback.

## Deployment

GitHub Pages serves the root of the `main` branch. The root `CNAME` file sets the custom domain to `opossumtrot.com`; retain it when rebuilding the site.

DNS is managed at Squarespace using its GitHub Pages preset. Four `A` records for `@` point to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`. The corresponding GitHub Pages IPv6 `AAAA` records are also configured. The `www` `CNAME` points to `lucaswatterson.github.io`. GitHub has issued the certificate for both domain variants, and Enforce HTTPS is enabled. The `www` address redirects to the apex domain.

Push a change to `main` to publish an update. No third-party packages, remotely hosted fonts, tracking scripts, or image services are required. The Allura script font is bundled locally with its SIL Open Font License in `assets/fonts/`.

## Verification

Run `python3 scripts/check.py` to check local page links, images, and photo metadata. Run `node --check assets/site.js` for JavaScript syntax validation.

## Botanical names

Botanical names appear beneath common names on product cards, product pages, and in the bag, using the locally hosted Allura script face. Chestnut (`Castanea spp.`) and persimmon (`Diospyros spp.`) remain at genus level until the nursery selections are confirmed. Mimosa is provisionally identified as the pink-flowered silk tree (`Albizia julibrissin`), explicitly flagged on its product page.

Name references: [NC State Extension: American elderberry](https://plants.ces.ncsu.edu/plants/sambucus-canadensis/), [pawpaw](https://plants.ces.ncsu.edu/plants/asimina-triloba/), [mimosa](https://plants.ces.ncsu.edu/plants/albizia-julibrissin/), and [chestnut and persimmon genera](https://gardening.ces.ncsu.edu/wp-content/uploads/2020/11/Table1.1.pdf). The elderberry name `Sambucus canadensis` is also treated as `Sambucus nigra` subsp. `canadensis` by some authorities.

Font source: [Google Fonts: Allura](https://github.com/google/fonts/tree/main/ofl/allura).
