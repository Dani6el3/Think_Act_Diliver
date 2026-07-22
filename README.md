# Daniel James — Campaign HQ

A single-page campaign site for Daniel James' NIMELSSA presidential candidacy.

## Structure

```
index.html        Main page markup
css/style.css      All styles (blueprint/blue theme)
js/data.js         Content: timeline, portfolio, pillars, projects, manifesto chapters
js/main.js         Interactivity: accordions, tabs, timeline clicks, scroll reveal,
                   manifesto reader, theme toggle, mobile menu
assets/            Your campaign photos (hero, portraits, poster)
```

## Editing content

Almost everything you'll want to change lives in **js/data.js** — it's plain
JavaScript objects/arrays, no build step required:

- `TIMELINE` — the six Leadership Journey stops (problem / approach / impact)
- `PORTFOLIO` — the tabbed portfolio dashboard
- `PILLARS` — the four Blueprint pillars (why / how / who / timeline / outcome)
- `PROJECTS` — the six signature project cards
- `CHAPTERS` — the full manifesto reader content

Edit the text inside the quotes, save, and refresh your browser — no rebuild step.

## Editing design

All styling is in **css/style.css**, using CSS custom properties at the top:

```css
:root{
  --navy: #0A1B3D;      /* deep background */
  --blue: #2451E8;      /* primary brand blue */
  --cyan: #6FD3FF;      /* blueprint accent lines */
  --gold: #E8A33D;      /* single warm accent — used only for the Vote button */
  --paper: #F3F6FC;     /* light section background */
}
```

Change these and the whole site's palette updates.

## Running locally

No build tools needed — it's plain HTML/CSS/JS. Just open `index.html` directly
in a browser, or for best results (so relative image paths always resolve),
serve the folder locally:

```bash
# Python
python3 -m http.server 8000

# or Node
npx serve .
```

Then visit `http://localhost:8000`.

## Notes

- Fonts (Fraunces, Inter, IBM Plex Mono) load from Google Fonts via CDN —
  you'll need an internet connection for them to render correctly.
- Images are referenced from `assets/` as normal files (not base64), so they're
  easy to swap — just replace the file and keep the same name, or update the
  path in `index.html`.
- The mobile menu, dark/light toggle, and scroll-reveal animations are all in
  `main.js` near the top if you want to adjust behavior.
