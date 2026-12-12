# about.tagwise.uk

Public information site for Tagwise LTD, served by GitHub Pages from `main` (root) at https://about.tagwise.uk.

Plain HTML and CSS, no build step. Edit a file, commit to `main`, and Pages republishes in a minute or two.

## Files

| Path | What |
| --- | --- |
| `index.html` | Home page |
| `privacy.html` | Privacy notice (**DRAFT**: needs review) |
| `404.html` | Not-found page |
| `css/site.css` | Brand tokens (from Tagwise-saas `resources/css/app.css`), layout, light and dark themes |
| `js/theme.js` | Follows the system theme; the header button switches light/dark and remembers it in `localStorage` |
| `js/year.js` | Footer year |
| `fonts/` | Space Grotesk and Public Sans, self-hosted woff2 (SIL Open Font License, see `OFL-*.txt`) |
| `assets/brand/` | Logo files, copied from Tagwise-flutter `assets/brand/` |
| `assets/og-image.png` | Link-preview image, rendered from `tools/og-image.html` |
| `favicon*`, `apple-touch-icon.png` | From Tagwise-saas `public/` |
| `CNAME` | Custom domain for Pages |

No cookies, analytics or third-party requests. The contact button links out to a Google Form.

## Still to do

- Privacy notice: replace `{{ICO_NUMBER}}` and the `{{TODO: ...}}` items, get the text reviewed, then remove the DRAFT banner.

## Regenerate the OG image

```sh
chrome --headless=new --allow-file-access-from-files --window-size=1200,630 \
  --screenshot=assets/og-image.png tools/og-image.html
```
