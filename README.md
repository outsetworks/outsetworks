# Outset Works website

Static site for outsetworks.com, served by GitHub Pages from this repo (keep `CNAME`). No build step.

## Structure

- Pages: `index.html`, `404.html`, and `<page>/index.html` for fractional-cto, consultancy, product-building, ai, products, about, contact, privacy and legal.
- Shared styles and script: `assets/site.css`, `assets/site.js`. Fonts (Gabarito and Hanken Grotesk, OFL) are self-hosted in `assets/fonts/`.
- Bump `?v=` on `site.css` in every page when the styles change.
- Illustrations are in `images/art/` as AVIF with a JPEG fallback. `-m` files are the phone and portrait tablet crops.
- Header, footer, closing section, head tags and the Plausible snippet are repeated in every page. Change them in all pages together.
- Add new pages to `sitemap.xml`.

## Development guidelines

- Do not add HTML comments to any files.
- Never write the email address in plain text. Use `<a href="/contact/" data-email="aGVsbG9Ab3V0c2V0d29ya3MuY29t">`. `assets/site.js` decodes it when it scrolls into view. Add `data-keep-label` to keep the link text instead of showing the address.
- Plausible only starts on outsetworks.com hostnames, so local previews are not counted.

## Design guidelines

- Palette: flame `#F76818`, amber `#FF9A45`, peach `#F8CCA0`, ember `#B23400`, ink `#221D20`, coal `#2C2828`, grey `#DCDBDD`. Flame, coal and peach match the illustrations, so text can sit beside them without a seam.
- Type: Gabarito for headings and names, Hanken Grotesk for text.
- Text on orange is ink, never white.
- Illustrations, not photos of people.
- Check 390px, 890x626 (foldable, landscape) and desktop.
