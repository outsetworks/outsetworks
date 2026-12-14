# Outset Works website

Static site for outsetworks.com, served by GitHub Pages from this repo (keep `CNAME`). No build step.

## Structure

- Pages: `index.html`, `404.html`, and `<page>/index.html` for fractional-cto, consultancy, product-building, ai, products, about, contact, privacy and legal.
- Shared styles and script: `assets/site.css`, `assets/site.js`. Fonts (Geist, Geist Mono, OFL) are self-hosted in `assets/fonts/`.
- Header, footer, head tags and the Plausible snippet are repeated in every page. Change them in all pages together.
- Add new pages to `sitemap.xml`.

## Development guidelines

- Do not add HTML comments to any files.
- Never write the email address in plain text. Use `<a href="#" data-email="aGVsbG9Ab3V0c2V0d29ya3MuY29t">`. `assets/site.js` decodes it when it scrolls into view.
- Plausible only starts on outsetworks.com hostnames, so local previews are not counted.

## Design guidelines

- Palette: canvas `#F2F4F3`, panel `#FFFFFF`, ink `#0E1A16`, muted `#56635E`, line `#D9DFDC`, green `#0A7F5A`, brand orange `#FF6A00` (mark and human checkpoints only, never text).
- Type: Geist for everything; Geist Mono only for terminal-style content.
- Always check mobile viewports (390px) as well as desktop.
